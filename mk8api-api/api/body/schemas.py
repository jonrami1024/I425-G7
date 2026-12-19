# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: schemas.py
# Description:

from pydantic import BaseModel, ConfigDict
from api.builds.schemas import PaginationMeta


class BodyBase(BaseModel):
    body_id: int
    name: str
    vehicle_type: str
    body_group_id: int
    image_file: str

    model_config = ConfigDict(
        from_attributes=True
    )


class BodyRead(BodyBase):
    pass


class BodyPage(BaseModel):
    meta: PaginationMeta
    bodies: list[BodyRead]