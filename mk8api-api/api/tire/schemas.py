# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: schemas.py
# Description:

from pydantic import BaseModel, ConfigDict
from api.builds.schemas import PaginationMeta


class TireBase(BaseModel):
    tire_id: int
    name: str
    tire_group_id: int
    image_file: str

    model_config = ConfigDict(
        from_attributes=True
    )


class TireRead(TireBase):
    pass


class TirePage(BaseModel):
    meta: PaginationMeta
    tires: list[TireRead]