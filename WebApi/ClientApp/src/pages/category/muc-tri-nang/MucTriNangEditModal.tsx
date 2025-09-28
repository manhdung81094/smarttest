import { Box, Checkbox, FormControl, Textarea } from "@primer/react";
import { Controller, useForm } from "react-hook-form";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { IMucTriNang } from "../../../model/respone/category/IMucTriNang";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";

const MucTriNangEditModal = () => {
  const dispatch = useAppDispatch();
  const { mucTriNangEditing, status } = useAppSelector(
    (x) => x.category.mucTriNang
  );
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setError,
    control,
    formState: { errors },
  } = useForm<IMucTriNang>({
    defaultValues: mucTriNangEditing,
  });
  const onSubmit = (data: IMucTriNang) => {
    dispatch(
      rootActions.category.mucTriNang.SAVE_START({
        ...data,
        id: mucTriNangEditing?.id ?? 0,
      })
    );
  };
  return (
    <Modal
      isOpen={true}
      title={mucTriNangEditing?.name ?? "Thêm mới"}
      onClose={() => {
        dispatch(rootActions.category.mucTriNang.CLOSE_EDIT_MODAL(undefined));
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
          <Box width={1}>
            <FormControl>
              <FormControl.Label>Thứ tự</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                name="order"
                validateMessage="Vui lòng điền thứ tự"
              />
            </FormControl>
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
              dispatch(
                rootActions.category.mucTriNang.CLOSE_EDIT_MODAL(undefined)
              );
            }}
          />
          <Button
            text={mucTriNangEditing ? "Cập nhật" : "Thêm mới"}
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

export default MucTriNangEditModal;
