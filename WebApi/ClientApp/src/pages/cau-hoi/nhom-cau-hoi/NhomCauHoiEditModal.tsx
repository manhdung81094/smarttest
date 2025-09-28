import { Box, Checkbox, FormControl, Textarea } from "@primer/react";
import { Controller, useForm } from "react-hook-form";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import ComboboxMonHoc from "../../../components-data/mon-hoc/combobox-monhoc";
import { ISMT_NhomCauHoi_Vm } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_Vm";
import SelecboxMucTriNang from "../../../components-data/muc-tri-nang/selectbox-muctrinang";

const NhomCauHoiEditModal = () => {
  const dispatch = useAppDispatch();
  const { nhomCauHoiEditing, status } = useAppSelector(
    (x) => x.cauHoi.nhomCauHoi
  );
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<ISMT_NhomCauHoi_Vm>({
    defaultValues: nhomCauHoiEditing,
  });
  const onSubmit = (data: ISMT_NhomCauHoi_Vm) => {
    dispatch(
      rootActions.cauHoi.nhomCauHoi.SAVE_START({
        ...data,
        id: nhomCauHoiEditing?.id ?? 0,
      })
    );
  };
  return (
    <Modal
      isOpen={true}
      title={nhomCauHoiEditing?.name ?? "Thêm mới"}
      onClose={() => {
        dispatch(rootActions.cauHoi.nhomCauHoi.CLOSE_EDIT_MODAL(undefined));
      }}
      width={"large"}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 0",
          }}
        >
          <Box width={1} sx={{ display: "grid", gap: 2 }}>
            <FormControl>
              <FormControl.Label>Mã</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                name="code"
                width={200}
                validateMessage="Vui lòng điền mã"
              />
            </FormControl>
          </Box>
          <Box width={1}>
            <FormControl>
              <FormControl.Label>Tên</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                name="name"
                block
                validateMessage="Vui lòng điền Tên"
              />
            </FormControl>
          </Box>
          <Box width={1}>
            <Controller
              control={control}
              name="id_mon"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Môn học</FormControl.Label>
                  <ComboboxMonHoc
                    {...field}
                    isReadonly={nhomCauHoiEditing && nhomCauHoiEditing.id > 0}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />
          </Box>
          <Box width={1}>
            <Controller
              control={control}
              name="note"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Ghi chú</FormControl.Label>
                  <Textarea block {...field} />
                </FormControl>
              )}
            />
          </Box>
          <Box
            sx={{
              display: "grid",
              gap: 2,
              width: "100%",
              mt: 2,
            }}
          >
            <Controller
              control={control}
              name="status"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Kích hoạt</FormControl.Label>
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => {
                      field.onChange(e.target.checked);
                    }}
                  />
                </FormControl>
              )}
            />
          </Box>
        </Box>
        <ModalActions>
          <Button
            text="Đóng"
            size="small"
            onClick={() => {
              dispatch(
                rootActions.cauHoi.nhomCauHoi.CLOSE_EDIT_MODAL(undefined)
              );
            }}
          />
          <Button
            text={nhomCauHoiEditing ? "Cập nhật" : "Thêm mới"}
            variant="primary"
            size="small"
            type="submit"
            isLoading={status === eReducerStatusBase.is_saving}
          />
        </ModalActions>
      </form>
    </Modal>
  );
};

export default NhomCauHoiEditModal;
