# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: services.py
# Description:
from sqlmodel import select, Session
from fastapi import HTTPException
from api.body.models import Bodies
from sqlalchemy import func
from api.body.schemas import BodyPage
from api.builds.schemas import PaginationMeta
from api.utilities.sorting import apply_sorting


class BodyService:
    def __init__(self, session: Session):
        self.session = session

    def fetch_karts(self, limit: int | None = None, offset: int = 0, sort: str | None = None):
        return self.paginate_karts(limit=limit, offset=offset, sort=sort)
    def fetch_kart(self, body_id):
        kart = self.session.get(Bodies, body_id)
        if not kart:
            raise HTTPException(status_code=404, detail="Body not found")
        return kart
    def fetch_kart_kartType(self, body_id: int):
        kart = self.fetch_kart(body_id)
        if not kart.body_group:
            raise HTTPException(status_code=404, detail="Body group not found for this body")
        return kart.body_group
    def fetch_kart_builds(self, part_id: int):
        part = self.fetch_kart(part_id)
        return part.builds

    def paginate_karts(self, limit: int | None = None, offset: int = 0, sort: str | None = None):
        total_stmt = select(func.count()).select_from(Bodies)
        total = self.session.exec(total_stmt).one()

        if limit is None:
            limit = total or 1

        stmt = select(Bodies).offset(offset).limit(limit)

        if sort is not None:
            stmt = apply_sorting(stmt, sort, Bodies)

        karts = self.session.exec(stmt).all()

        total_pages = (total + limit - 1) // limit
        current_page = (offset // limit) + 1
        next_page = current_page + 1 if offset + limit < total else None
        previous_page = current_page - 1 if current_page > 1 else None

        return BodyPage(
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
            bodies=karts
        )
