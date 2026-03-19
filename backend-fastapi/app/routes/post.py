from fastapi import APIRouter, Query
from controllers.post import get_dashboard_controller
from services.post import (
    get_institution_info, 
    get_avg_salary, 
    get_hiring, 
    get_ratio, 
    get_health, 
    get_risk,
    # get_quik
)

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/{institution}")
def get_all_stats(institution: str = Query(..., description="기관명")):
    """
    프론트엔드 메인 대시보드에 필요한 모든 통계 데이터를 한 번에 반환.
    """
    return {
        "info": get_institution_info(institution),
        "salary": get_avg_salary(institution),
        "hiring": get_hiring(institution),
        "ratio": get_ratio(institution),
        "health": get_health(institution),
        "risk": get_risk(institution),
        # "attrition": get_quik(institution)
    }



