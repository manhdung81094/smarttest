import { ActionList, Box } from "@primer/react";
import { useMemo, useState } from "react";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import { ISMT_NhomCauHoi_MucTriNang } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_MucTriNang";

const NhomCauHoiMucTriNangEditModal = () => {
  const dispatch = useAppDispatch();
  const { nhomCauHoiAddMucTriNang, status } = useAppSelector(
    (x) => x.cauHoi.nhomCauHoi
  );
  const { mucTriNangs } = useMucTriNang();
  const idMucTriNangList =
    nhomCauHoiAddMucTriNang?.muc_tri_nangs.map((g) => g.id_muctrinang) ?? [];

  const data_except = mucTriNangs.filter(
    (g) => !idMucTriNangList.includes(g.id)
  );
  const [selected, setSelected] = useState<number[]>([]);

  const handleSelect = (value: number): void => {
    setSelected((prev) => {
      return selected.includes(value)
        ? selected.filter((g) => g !== value)
        : [...selected, value];
    });
  };

  const dataSave = useMemo(() => {
    return selected
      .map((g) => {
        return {
          id: 0,
          id_muctrinang: g,
          id_nhomcauhoi: nhomCauHoiAddMucTriNang?.id,
        } as ISMT_NhomCauHoi_MucTriNang;
      })
      .filter((g) => g.id_nhomcauhoi > 0);
  }, [selected]);

  return (
    <Modal
      isOpen={true}
      title={`${nhomCauHoiAddMucTriNang?.name} - Thêm mức độ: `}
      onClose={() => {
        dispatch(
          rootActions.cauHoi.nhomCauHoi.CLOSE_ADD_MUCTRINANG_MODAL(undefined)
        );
      }}
      width={"large"}
    >
      {data_except.length <= 0 ? (
        <Box sx={{ textAlign: "center" }}>
          <Text text="Không có dữ liệu lựa chọn" />
        </Box>
      ) : (
        <ActionList
          showDividers
          selectionVariant="multiple"
          role="menu"
          aria-label="Item"
        >
          {data_except.map((item) => (
            <ActionList.Item
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              role="menuitemcheckbox"
              selected={selected.includes(item.id)}
              aria-checked={selected.includes(item.id)}
              onSelect={() => handleSelect(item.id)}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Box>
                  <Text text={item.name} sx={{ fontWeight: "bold" }} />
                </Box>
              </Box>
            </ActionList.Item>
          ))}
        </ActionList>
      )}

      <ModalActions>
        <Button
          text="Đóng"
          size="small"
          onClick={() => {
            dispatch(
              rootActions.cauHoi.nhomCauHoi.CLOSE_ADD_MUCTRINANG_MODAL(
                undefined
              )
            );
          }}
        />
        <Button
          disabled={selected.length <= 0}
          text={"Cập nhật"}
          variant="primary"
          size="small"
          onClick={() => {
            dispatch(
              rootActions.cauHoi.nhomCauHoi.SAVE_MUCTRINANG_START(dataSave)
            );
          }}
          isLoading={status === eReducerStatusBase.is_saving}
        />
      </ModalActions>
    </Modal>
  );
};

export default NhomCauHoiMucTriNangEditModal;
