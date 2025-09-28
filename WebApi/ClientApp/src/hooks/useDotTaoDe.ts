import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";
import { useLayoutState } from "./useLayoutState";

export const useDotTaoDe = () => {
  const { status, dotTaoDes } = useAppSelector((x) => x.deThi.dotTaoDe);
  const { hoc_ky, nam_hoc } = useLayoutState();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(
        rootActions.deThi.dotTaoDe.LOAD_START({
          hoc_ky,
          nam_hoc,
        })
      );
    }
  }, [status]);

  const dotTaoDeDictionary = useMemo(() => {
    let obj: any = {};
    dotTaoDes.forEach((dotTaoDe) => {
      obj[dotTaoDe.id.toString()] = dotTaoDe;
    });
    return obj;
  }, [dotTaoDes]);
  return {
    dotTaoDes,
    dotTaoDeDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
