# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: services.py
# Description:

from sqlmodel import select, Session
from sqlalchemy import func
from fastapi import HTTPException

from api.glider.models import Gliders
from api.glider.schemas import GliderPage
from api.builds.schemas import PaginationMeta
from api.utilities.sorting import apply_sorting


class GliderService:
    def __init__(self, session: Session):
        self.session = session

    def fetch_gliders(self, limit=None, offset=0, sort=None):
        return self.paginate_gliders(limit, offset, sort)

    def paginate_gliders(self, limit=None, offset=0, sort=None):
        total_stmt = select(func.count()).select_from(Gliders)
        total = self.session.exec(total_stmt).one()

        if limit is None:
            limit = total or 1

        stmt = select(Gliders).offset(offset).limit(limit)

        if sort is not None:
            stmt = apply_sorting(stmt, sort, Gliders)

        gliders = self.session.exec(stmt).all()

        total_pages = (total + limit - 1) // limit
        current_page = (offset // limit) + 1

        next_page = current_page + 1 if offset + limit < total else None
        previous_page = current_page - 1 if current_page > 1 else None

        return GliderPage(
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
            gliders=gliders
        )

    def fetch_glider(self, glider_id):
        glider = self.session.get(Gliders, glider_id)
        if not glider:
            raise HTTPException(status_code=404, detail="Glider not found")
        return glider

    def fetch_glider_builds(self, part_id: int):
        part = self.fetch_glider(part_id)
        return part.builds