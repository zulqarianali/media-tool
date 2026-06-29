from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class AnalyzeRequest(BaseModel):
    url: str

class ProcessingOption(BaseModel):
    id: str
    name: str
    description: Optional[str] = None

class AnalyzeResponse(BaseModel):
    url: str
    source_type: str
    title: str
    thumbnail: Optional[str] = None
    duration: Optional[int] = None # in seconds
    available_options: List[ProcessingOption]

class ProcessRequest(BaseModel):
    url: str
    options: List[str] # List of selected option IDs

class ProcessResponse(BaseModel):
    task_id: str
    status: str
    message: str

class TaskStatusResponse(BaseModel):
    task_id: str
    status: str # "queued", "processing", "completed", "failed"
    progress: Optional[float] = 0.0 # 0 to 100
    message: Optional[str] = None
    result_url: Optional[str] = None
    error: Optional[str] = None
