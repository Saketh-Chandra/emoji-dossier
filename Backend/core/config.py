from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Azure OpenAI credentials and model configuration.

    Values are read from environment variables first; the defaults here match
    the credentials provided in the assignment so the app works out-of-the-box
    even without a .env file.  Override any value by setting the corresponding
    environment variable or adding it to Backend/.env.
    """

    AZURE_OPENAI_API_KEY: str = ""
    AZURE_OPENAI_ENDPOINT: str = ""
    AZURE_OPENAI_API_VERSION: str = "2024-12-01-preview"
    AZURE_OPENAI_DEPLOYMENT_NAME: str = "gpt-4o-mini"
    AZURE_OPENAI_MODEL_NAME: str = "gpt-4o-mini"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
