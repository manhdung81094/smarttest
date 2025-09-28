import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";

export const useCauTrucDe = () => {
  const { status, cauTrucDeThis } = useAppSelector((x) => x.deThi.cauTrucDeThi);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.deThi.cauTrucDeThi.LOAD_START(undefined));
    }
  }, [status]);

  const source = useMemo(() => {
    return cauTrucDeThis.filter((g) => g.status);
  }, [cauTrucDeThis]);

  const dotTaoDeDictionary = useMemo(() => {
    let obj: any = {};
    source.forEach((cauTrucDe) => {
      obj[cauTrucDe.id.toString()] = cauTrucDe;
    });
    return obj;
  }, [source]);
  return {
    cauTrucDeThis: source,
    dotTaoDeDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
