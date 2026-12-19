# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: routes.py
# Description:

from fastapi import APIRouter, Depends, Query
from typing import Annotated, Optional

from api.dependencies import SessionDep, get_current_user, role_required, AdminDep, UserManagerDep, AdvancedUserDep, BasicUserDep
from .schemas import TireRead, TirePage
from .services import TireService
from api.tireGroup.schemas import TireGroupRead
from api.builds.schemas import BuildRead

router = APIRouter(
    prefix="/tires",
    tags=["Tires"],
    # dependencies=[Depends(get_current_user)]
)

def get_service(session: SessionDep) -> TireService:
    return TireService(session)

ServiceDep = Annotated[TireService, Depends(get_service)]

@router.get("/", response_model=TirePage, summary="Get all tires")
def get_tires(
    service: ServiceDep,
    limit: Optional[int] = Query(default=None, ge=1),
    offset: Optional[int] = Query(default=0, ge=0),
    sort: Optional[str] = Query(default=None)
):
    return service.fetch_tires(limit=limit, offset=offset, sort=sort)

@router.get("/{tire_id}", response_model=TireRead, summary="Get one tire")
def get_tire(service: ServiceDep, tire_id: int):
    return service.fetch_tire(tire_id)

@router.get("/{tire_id}/stats", response_model=TireGroupRead, summary="Get a tire's stats (its tire group)")
def get_tire_stats(service: ServiceDep, tire_id: int):
    return service.fetch_tire_tireGroup(tire_id)

@router.get("/{tire_id}/builds", response_model=list[BuildRead], summary="Get all builds that use a tire")
def get_tire_builds(service: ServiceDep, tire_id: int):
    return service.fetch_tire_builds(tire_id)
