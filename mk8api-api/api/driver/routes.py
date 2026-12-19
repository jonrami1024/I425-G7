# Jonathan Ramirez-Molina
# Date: 10/1/2026
# File: routes.py
# Description:

from fastapi import APIRouter, Depends, Query
from typing import Annotated, Optional
from api.dependencies import SessionDep, get_current_user, role_required, AdminDep, UserManagerDep, AdvancedUserDep, BasicUserDep
from .schemas import DriverRead, DriverPage
from .services import DriverService
from api.driverSize.schemas import DriverGroupRead
from api.builds.schemas import BuildRead
from fastapi import APIRouter, Depends, Query
from typing import Annotated, Optional, Union


router = APIRouter(
    prefix="/drivers",
    tags=["Drivers"],
    #dependencies=[Depends(get_current_user)]
)

def get_service(session: SessionDep) -> DriverService:
    return DriverService(session)

ServiceDep = Annotated[DriverService, Depends(get_service)]

@router.get("/", response_model=DriverPage, summary="Get all drivers")
def get_drivers(
    service: ServiceDep,
    limit: Optional[int] = Query(default=None, ge=1),
    offset: Optional[int] = Query(default=0, ge=0),
    sort: Optional[str] = Query(default=None)
):
    return service.fetch_drivers(limit=limit, offset=offset, sort=sort)

@router.get("/{driver_id}", response_model=DriverRead, summary="Get one driver")
def get_driver(service: ServiceDep, driver_id: int):
    return service.fetch_driver(driver_id)

@router.get("/{driver_id}/stats", response_model=DriverGroupRead, summary="Get a driver's stats (its driver group)")
def get_driver_size(service: ServiceDep, driver_id: int):
    return service.fetch_driver_driverSize(driver_id)

@router.get("/{driver_id}/builds", response_model=list[BuildRead], summary="Get all builds that use a driver")
def get_driver_builds(service: ServiceDep, driver_id: int):
    return service.fetch_driver_builds(driver_id)
