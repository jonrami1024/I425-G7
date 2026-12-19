# Jonathan Ramirez-Molina
# Date: 10/3/2026
# File: routes.py
# Description:

from fastapi import APIRouter, Depends, Query
from typing import Annotated, Optional

from api.dependencies import SessionDep, get_current_user, role_required, AdminDep, UserManagerDep, AdvancedUserDep, BasicUserDep
from .schemas import GliderRead, GliderPage
from .services import GliderService
from api.builds.schemas import BuildRead

router = APIRouter(
    prefix="/gliders",
    tags=["Gliders"],
    # dependencies=[Depends(get_current_user)]
)

def get_service(session: SessionDep) -> GliderService:
    return GliderService(session)

ServiceDep = Annotated[GliderService, Depends(get_service)]

@router.get("/", response_model=GliderPage, summary="Get all gliders and their stats")
def get_gliders(
    service: ServiceDep,
    limit: Optional[int] = Query(default=None, ge=1),
    offset: Optional[int] = Query(default=0, ge=0),
    sort: Optional[str] = Query(default=None)
):
    return service.fetch_gliders(limit=limit, offset=offset, sort=sort)

@router.get("/{glider_id}", response_model=GliderRead, summary="Get one glider and its stats")
def get_glider(service: ServiceDep, glider_id: int):
    return service.fetch_glider(glider_id)

@router.get("/{glider_id}/builds", response_model=list[BuildRead], summary="Get all builds that use a glider")
def get_glider_builds(service: ServiceDep, glider_id: int):
    return service.fetch_glider_builds(glider_id)
