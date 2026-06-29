from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from .models import AnalyzeRequest, AnalyzeResponse, ProcessRequest, ProcessResponse, TaskStatusResponse, ProcessingOption
from .queue_manager import queue_manager
from .handlers.generic import GenericHandler
from typing import List

app = FastAPI(title="Media Processing API")

# Setup CORS (allow frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    queue_manager.start_worker()

def get_handler_for_url(url: str):
    if GenericHandler.can_handle(url):
        return GenericHandler()
    raise HTTPException(status_code=400, detail="No handler found for this URL.")

@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_url(req: AnalyzeRequest):
    handler = get_handler_for_url(req.url)
    try:
        metadata = await handler.extract_metadata(req.url)
        
        # Add some mock options for the frontend to display
        options = [
            ProcessingOption(id="video_1080p", name="Video (1080p)", description="High quality video format"),
            ProcessingOption(id="audio_mp3", name="Audio only (MP3)", description="Extract audio as MP3"),
        ]
        
        return AnalyzeResponse(
            url=req.url,
            source_type=metadata.get("source_type", "unknown"),
            title=metadata.get("title", "Unknown Title"),
            thumbnail=metadata.get("thumbnail"),
            duration=metadata.get("duration"),
            available_options=options
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

async def process_media_task(handler, url: str, options: List[str], task_id: str):
    def update_progress(progress: float, message: str):
        queue_manager.update_task_progress(task_id, progress, message)
    
    return await handler.process_media(url, options, update_progress)

@app.post("/api/process", response_model=ProcessResponse)
async def process_media(req: ProcessRequest):
    handler = get_handler_for_url(req.url)
    
    task_id = queue_manager.add_task(
        func=process_media_task,
        handler=handler,
        url=req.url,
        options=req.options
    )
    
    return ProcessResponse(
        task_id=task_id,
        status="queued",
        message="Task added to processing queue."
    )

@app.get("/api/status/{task_id}", response_model=TaskStatusResponse)
async def get_task_status(task_id: str):
    task_info = queue_manager.get_task_status(task_id)
    if not task_info:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return TaskStatusResponse(
        task_id=task_info.task_id,
        status=task_info.status,
        progress=task_info.progress,
        message=task_info.message,
        result_url=task_info.result_url,
        error=task_info.error
    )
