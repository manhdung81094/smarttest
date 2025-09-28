import { useEffect, useMemo } from "react";
import { rootActions } from "../state/actions/rootActions";
import { eReducerStatusBase } from "../state/reducer-model/eReducerStatusBase";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";
import { IThongTinToChucThiRequest } from "../model/request/category/IThongTinToChucThiRequest";
import { useDebounce } from "use-debounce";

export const useToChucThi = (request: IThongTinToChucThiRequest) => {
  const { status, toChucThis } = useAppSelector((x) => x.category.toChucThi);
  const dispatch = useAppDispatch();

  const [debouncedRequest] = useDebounce(request, 500);

  useEffect(() => {
    if (debouncedRequest.id_mon) {
      dispatch(rootActions.category.toChucThi.LOAD_START(debouncedRequest));
    }
  }, [debouncedRequest]);

  const toChucThiDictionary = useMemo(() => {
    let obj: any = {};
    toChucThis.forEach((toChucThi) => {
      obj[toChucThi.id_thi.toString()] = toChucThi;
    });
    return obj;
  }, [toChucThis]);
  return {
    toChucThis: toChucThis,
    toChucThiDictionary,
    isLoading: status === eReducerStatusBase.is_loading,
  };
};
