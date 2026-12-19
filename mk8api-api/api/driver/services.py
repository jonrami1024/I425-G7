# Jonathan Ramirez-Molina
# Date: 10/1/2026
# File: services.py
# Description:

from sqlmodel import select, Session
from fastapi import HTTPException
from api.driver.models import Drivers
from sqlalchemy import func

from api.driver.schemas import DriverPage
from api.builds.schemas import PaginationMeta
from api.utilities.sorting import apply_sorting


class DriverService:
    def __init__(self, session: Session):
        self.session = session

    def fetch_drivers(self, limit: int | None = None, offset: int = 0, sort: str | None = None):
        return self.paginate_drivers(limit=limit, offset=offset, sort=sort)


    def fetch_driver(self, driver_id):
        driver = self.session.get(Drivers, driver_id)
        if not driver:
            raise HTTPException(status_code=404, detail="Driver not found")
        return driver
    def fetch_driver_driverSize(self, driver_id: int):
        driver = self.fetch_driver(driver_id)
        if not driver.driver_group:
            raise HTTPException(status_code=404, detail="Driver group not found for this driver")
        return driver.driver_group
    def fetch_driver_builds(self, part_id: int):
        part = self.fetch_driver(part_id)
        return part.builds

    def paginate_drivers(self, limit: int | None = None, offset: int = 0, sort: str | None = None):
        total_stmt = select(func.count()).select_from(Drivers)
        total = self.session.exec(total_stmt).one()

        if limit is None:
            limit = total or 1

        stmt = select(Drivers).offset(offset).limit(limit)

        if sort is not None:
            stmt = apply_sorting(stmt, sort, Drivers)

        drivers = self.session.exec(stmt).all()

        total_pages = (total + limit - 1) // limit
        current_page = (offset // limit) + 1
        next_page = current_page + 1 if offset + limit < total else None
        previous_page = current_page - 1 if current_page > 1 else None

        return DriverPage(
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
            drivers=drivers
        )
