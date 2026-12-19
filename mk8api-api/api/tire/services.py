# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: services.py
# Description:

from sqlmodel import select, Session
from sqlalchemy import func
from fastapi import HTTPException

from api.tire.models import Tires
from api.tire.schemas import TirePage
from api.builds.schemas import PaginationMeta
from api.utilities.sorting import apply_sorting


class TireService:
    def __init__(self, session: Session):
        self.session = session

    def fetch_tires(self, limit=None, offset=0, sort=None):
        return self.paginate_tires(limit, offset, sort)

    def paginate_tires(self, limit=None, offset=0, sort=None):
        total_stmt = select(func.count()).select_from(Tires)
        total = self.session.exec(total_stmt).one()

        if limit is None:
            limit = total or 1

        stmt = select(Tires).offset(offset).limit(limit)

        if sort is not None:
            stmt = apply_sorting(stmt, sort, Tires)

        tires = self.session.exec(stmt).all()

        total_pages = (total + limit - 1) // limit
        current_page = (offset // limit) + 1

        next_page = current_page + 1 if offset + limit < total else None
        previous_page = current_page - 1 if current_page > 1 else None

        return TirePage(
            meta=PaginationMeta(
                limit=limit,
                offset=offset,
                total=total,
                total_pages=total_pages,
                current_page=current_page,
                next_page=next_page,
                previous_page=previous_page,
                sort=sort
            ),
            tires=tires
        )

    def fetch_tire(self, tire_id):
        tire = self.session.get(Tires, tire_id)
        if not tire:
            raise HTTPException(status_code=404, detail="Tire not found")
        return tire

    def fetch_tire_tireGroup(self, tire_id: int):
        tire_obj = self.fetch_tire(tire_id)
        if not tire_obj.tire_group:
            raise HTTPException(status_code=404, detail="Tire Group not found")
        return tire_obj.tire_group

    def fetch_tire_builds(self, part_id: int):
        part = self.fetch_tire(part_id)
        return part.builds