from abc import ABC, abstractmethod
from typing import Dict, Any, Optional

class BaseHandler(ABC):
    @classmethod
    @abstractmethod
    def can_handle(cls, url: str) -> bool:
        """Return True if this handler can process the given URL."""
        pass

    @abstractmethod
    async def extract_metadata(self, url: str) -> Dict[str, Any]:
        """
        Extract metadata from the URL.
        Must return a dict matching the AnalyzeResponse structure (excluding available_options which can be added later).
        """
        pass

    @abstractmethod
    async def process_media(self, url: str, options: list[str], update_progress: callable) -> str:
        """
        Process the media.
        :param url: The media URL
        :param options: Selected processing options
        :param update_progress: A callback function update_progress(progress_float, message_string)
        :return: A result string (e.g., download URL or file path)
        """
        pass
