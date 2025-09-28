import { Box, Checkbox, FormControl, Textarea } from "@primer/react";
import { Controller, useForm } from "react-hook-form";
import ComboboxChuDe from "../../../components-data/chu-de/combobox-chude";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { ISMT_ChuDe_Vm } from "../../../model/respone/category/ISMT_ChuDe";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";

const ChuDeEditModal = () => {
  const dispatch = useAppDispatch();
  const { chuDeEditing, status } = useAppSelector((x) => x.category.chuDe);
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<ISMT_ChuDe_Vm>({
    defaultValues: chuDeEditing,
  });
  const onSubmit = (data: ISMT_ChuDe_Vm) => {
    dispatch(
      rootActions.category.chuDe.SAVE_START({
        ...data,
        id: chuDeEditing?.id ?? 0,
      })
    );
  };
  return (
    <Modal
      isOpen={true}
      title={chuDeEditing?.name ?? "Thêm mới"}
      onClose={() => {
        dispatch(rootActions.category.chuDe.CLOSE_EDIT_MODAL(undefined));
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
          <Box width={1}>
            <Controller
              control={control}
              name="parent_id"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Danh mục cha</FormControl.Label>
                  <ComboboxChuDe
                    id_nhomcauhoi={chuDeEditing?.id_nhomcauhoi ?? 0}
                    value={field.value}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />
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
            size="medium"
            onClick={() => {
              dispatch(rootActions.category.chuDe.CLOSE_EDIT_MODAL(undefined));
            }}
          />
          <Button
            text={chuDeEditing ? "Cập nhật" : "Thêm mới"}
            variant="primary"
            size="medium"
            type="submit"
            isLoading={status === eReducerStatusBase.is_saving}
          />
        </ModalActions>
      </form>
    </Modal>
  );
};

export default ChuDeEditModal;
