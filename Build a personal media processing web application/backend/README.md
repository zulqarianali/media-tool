# Media Processing Backend

This is the FastAPI backend for the personal media processing application.

## Local Installation

1. Make sure you have Python 3.9+ installed.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

## API Documentation

Once the server is running, visit `http://localhost:8000/docs` to see the interactive API documentation provided by Swagger UI.

## Modular Handlers

To add a new media handler, create a new class in `app/handlers/` that inherits from `BaseHandler` and implement the required methods. Then, update the `get_handler_for_url` function in `app/main.py` to include your new handler.
