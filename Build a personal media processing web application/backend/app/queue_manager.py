import asyncio
import uuid
from typing import Dict, Any, Callable
from pydantic import BaseModel

class TaskInfo(BaseModel):
    task_id: str
    status: str # "queued", "processing", "completed", "failed"
    progress: float = 0.0
    message: str = "Task queued"
    result_url: str | None = None
    error: str | None = None

class QueueManager:
    def __init__(self):
        self.tasks: Dict[str, TaskInfo] = {}
        self.queue: asyncio.Queue = asyncio.Queue()
        self.worker_task = None
    
    def start_worker(self):
        if self.worker_task is None:
            self.worker_task = asyncio.create_task(self._worker())

    async def _worker(self):
        while True:
            task_id, func, kwargs = await self.queue.get()
            self.tasks[task_id].status = "processing"
            self.tasks[task_id].message = "Starting processing..."
            
            try:
                # Inject task_id into kwargs so the func can update progress
                kwargs['task_id'] = task_id
                # Execute the actual processing function
                result = await func(**kwargs)
                self.tasks[task_id].status = "completed"
                self.tasks[task_id].progress = 100.0
                self.tasks[task_id].message = "Processing completed successfully."
                self.tasks[task_id].result_url = result
            except Exception as e:
                self.tasks[task_id].status = "failed"
                self.tasks[task_id].error = str(e)
                self.tasks[task_id].message = "Processing failed."
            finally:
                self.queue.task_done()

    def add_task(self, func: Callable, **kwargs) -> str:
        task_id = str(uuid.uuid4())
        self.tasks[task_id] = TaskInfo(
            task_id=task_id,
            status="queued"
        )
        self.queue.put_nowait((task_id, func, kwargs))
        return task_id

    def get_task_status(self, task_id: str) -> TaskInfo | None:
        return self.tasks.get(task_id)

    def update_task_progress(self, task_id: str, progress: float, message: str):
        if task_id in self.tasks:
            self.tasks[task_id].progress = progress
            self.tasks[task_id].message = message

# Global instance
queue_manager = QueueManager()
