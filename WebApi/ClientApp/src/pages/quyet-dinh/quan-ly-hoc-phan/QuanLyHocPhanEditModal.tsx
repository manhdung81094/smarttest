import { PlusIcon, TrashIcon } from "@primer/octicons-react";
import { Box, Checkbox, FormControl, Textarea } from "@primer/react";
import { Controller, useForm } from "react-hook-form";
import ComboboxGiaoVien from "../../../components-data/giao-vien/combobox-giaovien";
import ComboboxMonHoc from "../../../components-data/mon-hoc/combobox-monhoc";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { ISMT_QuyetDinh_QuanLyHocPhan_Sub } from "../../../model/respone/quyet-dinh/quan-ly-hoc-phan/ISMT_QuyetDinh_QuanLyHocPhan_Sub";
import { ISMT_QuyetDinh_QuanLyHocPhan_Vm } from "../../../model/respone/quyet-dinh/quan-ly-hoc-phan/ISMT_QuyetDinh_QuanLyHocPhan_Vm";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import Text from "../../../components-ui/text";
import { v4 as uuidv4 } from "uuid";
import ComboboxHocKy from "../../../components-data/combobox-hocky";
import ComboboxNamHoc from "../../../components-data/combobox-namhoc";
import ComboboxHocKyDangKy from "../../../components-data/combobox-hockydangky";
import { formatDate } from "../../../utils/convertDate";

const mainActions = rootActions.quyetDinh.quanLyHocPhan;
const QuanLyHocPhanEditModal = () => {
  const dispatch = useAppDispatch();
  const { quanLyHocPhanEditing, status } = useAppSelector(
    (x) => x.quyetDinh.quanLyHocPhan
  );
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setError,
    watch,
    control,
    formState: { errors },
  } = useForm<ISMT_QuyetDinh_QuanLyHocPhan_Vm>({
    defaultValues: {
      ...quanLyHocPhanEditing,
      quyet_dinh_subs:
        quanLyHocPhanEditing?.quyet_dinh_subs?.map((g, index) => {
          return {
            ...g,
            index: index + 1,
          };
        }) ?? [],
    },
  });

  const onSubmit = (data: any) => {
    dispatch(
      mainActions.SAVE_START({
        ...data,
      })
    );
  };

  return (
    <Modal
      isOpen={true}
      title={quanLyHocPhanEditing?.quyet_dinh.id ? "Chỉnh sửa" : "Thêm mới"}
      onClose={() => {
        dispatch(mainActions.CLOSE_EDIT_MODAL(undefined));
      }}
      sx={{ width: "800px", maxWidth: "90vw" }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "10px 0",
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
            }}
          >
            <Controller
              control={control}
              name="quyet_dinh.hoc_ky"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Học kỳ</FormControl.Label>
                  <ComboboxHocKy
                    value={field.value}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />
            <Controller
              control={control}
              name="quyet_dinh.nam_hoc"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Năm học</FormControl.Label>
                  <ComboboxNamHoc
                    value={field.value}
                    onValueChanged={(value: string) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />
            <Controller
              control={control}
              name="quyet_dinh.ky_dang_ky"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Đợt</FormControl.Label>
                  <ComboboxHocKyDangKy
                    hoc_ky={watch("quyet_dinh.hoc_ky")}
                    nam_hoc={watch("quyet_dinh.nam_hoc")}
                    value={field.value}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />
          </Box>
          <FormControl>
            <FormControl.Label>Số quyết định</FormControl.Label>
            <TextInput
              register={register}
              errors={errors}
              required
              width={"300px"}
              name="quyet_dinh.so_quyet_dinh"
              validateMessage="Vui lòng nhập số quyết định"
            />
            {errors.quyet_dinh?.so_quyet_dinh && (
              <FormControl.Validation variant="error">
                {errors.quyet_dinh?.so_quyet_dinh.message}
              </FormControl.Validation>
            )}
          </FormControl>
          <FormControl>
            <FormControl.Label>Tên quyết định</FormControl.Label>
            <TextInput
              register={register}
              errors={errors}
              block
              required
              name="quyet_dinh.ten_quyet_dinh"
              validateMessage="Vui lòng nhập tên quyết định"
            />{" "}
            {errors.quyet_dinh?.ten_quyet_dinh && (
              <FormControl.Validation variant="error">
                {errors.quyet_dinh?.ten_quyet_dinh.message}
              </FormControl.Validation>
            )}
          </FormControl>
          <FormControl>
            <FormControl.Label>Ngày quyết định</FormControl.Label>
            <TextInput
              register={register}
              errors={errors}
              required
              type="date"
              name="quyet_dinh.ngay_quyet_dinh"
              width={200}
              value={formatDate(
                watch("quyet_dinh.ngay_quyet_dinh")?.toString() ?? "",
                "yyyy-mm-dd"
              )}
              validateMessage="Vui lòng nhập ngày quyết định"
            />{" "}
            {errors.quyet_dinh?.ngay_quyet_dinh && (
              <FormControl.Validation variant="error">
                {errors.quyet_dinh?.ngay_quyet_dinh.message}
              </FormControl.Validation>
            )}
          </FormControl>
          <Controller
            name="quyet_dinh.content"
            control={control}
            rules={{}}
            render={({ field }) => {
              return (
                <FormControl>
                  <FormControl.Label>Nội dung</FormControl.Label>
                  <Textarea
                    rows={5}
                    block
                    {...field}
                    onChange={(e) => {
                      field.onChange(e.target.value);
                    }}
                  />
                </FormControl>
              );
            }}
          />
          <FormControl>
            <FormControl.Label>Người ký</FormControl.Label>
            <TextInput
              register={register}
              errors={errors}
              required
              width={"300px"}
              name="quyet_dinh.nguoi_ky"
              validateMessage="Vui lòng nhập tên người ký"
            />
            {errors.quyet_dinh?.nguoi_ky && (
              <FormControl.Validation variant="error">
                {errors.quyet_dinh?.nguoi_ky.message}
              </FormControl.Validation>
            )}
          </FormControl>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 2,
              width: "100%",
            }}
          >
            <Box sx={{ width: "100%" }}>
              <FormControl>
                <FormControl.Label>Hiệu lực từ ngày</FormControl.Label>
                <TextInput
                  type="date"
                  block
                  register={register}
                  name="quyet_dinh.hieu_luc_tu_ngay"
                  value={formatDate(
                    watch("quyet_dinh.hieu_luc_tu_ngay")?.toString() ?? "",
                    "yyyy-mm-dd"
                  )}
                />
              </FormControl>
            </Box>
            <Box sx={{ width: "100%" }}>
              <FormControl>
                <FormControl.Label>Hiệu lực đến ngày</FormControl.Label>
                <TextInput
                  block
                  type="date"
                  register={register}
                  name="quyet_dinh.hieu_luc_den_ngay"
                  value={formatDate(
                    watch("quyet_dinh.hieu_luc_den_ngay")?.toString() ?? "",
                    "yyyy-mm-dd"
                  )}
                />
              </FormControl>
            </Box>
          </Box>
          <Box sx={{ width: "100%" }}>
            <Controller
              control={control}
              name="quyet_dinh.status"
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
          <Box sx={{ width: "100%" }}>
            <Controller
              control={control}
              name="quyet_dinh_subs"
              rules={{}}
              render={({ field }) => {
                const subs = field.value ?? [];
                const handleUpdateSub = (
                  index: number,
                  updated: Partial<ISMT_QuyetDinh_QuanLyHocPhan_Sub>
                ) => {
                  const current = subs[index];
                  const isSame = Object.entries(updated).every(
                    ([key, value]) =>
                      current[key as keyof ISMT_QuyetDinh_QuanLyHocPhan_Sub] ===
                      value
                  );
                  if (isSame) return;

                  const newSub = [...subs];
                  newSub[index] = { ...current, ...updated };
                  field.onChange(newSub);
                };

                return (
                  <DataTable
                    actionComponent={
                      <Box>
                        <Button
                          leadingVisual={PlusIcon}
                          text="Thêm"
                          variant="primary"
                          onClick={() => {
                            const newSub = [
                              ...subs.map((g, index) => {
                                return {
                                  ...g,
                                  index: index + 1,
                                };
                              }),
                              {
                                index: subs.length + 1,
                                id_cb: "",
                                id_mon: 0,
                                id_quyet_dinh:
                                  quanLyHocPhanEditing?.quyet_dinh?.id ?? 0,
                                uid: uuidv4(),
                                id: 0,
                              } as ISMT_QuyetDinh_QuanLyHocPhan_Sub,
                            ];
                            field.onChange(newSub);
                          }}
                        />
                      </Box>
                    }
                    data={subs}
                    emptyComponent={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text text="Chưa thêm dữ liệu" />
                      </Box>
                    }
                    columns={[
                      {
                        caption: "STT",
                        dataField: "index",
                        align: "center",
                      },
                      {
                        caption: "Giảng viên",
                        dataField: "id_cb",
                        width: "30%",
                        cellRender: (
                          data: ISMT_QuyetDinh_QuanLyHocPhan_Sub
                        ) => {
                          const index = subs.findIndex((x) => x === data);
                          return (
                            <ComboboxGiaoVien
                              block
                              value={data.id_cb}
                              onValueChanged={(value: string) => {
                                handleUpdateSub(index, {
                                  id_cb: value,
                                });
                              }}
                            />
                          );
                        },
                      },
                      {
                        caption: "Môn học",
                        dataField: "id_mon",
                        width: "50%",
                        cellRender: (
                          data: ISMT_QuyetDinh_QuanLyHocPhan_Sub
                        ) => {
                          const index = subs.findIndex((x) => x === data);
                          return (
                            <ComboboxMonHoc
                              block
                              value={data.id_mon}
                              onValueChanged={(value: number) => {
                                handleUpdateSub(index, {
                                  id_mon: value,
                                });
                              }}
                            />
                          );
                        },
                      },
                      {
                        caption: "#",
                        dataField: "",
                        cellRender: (
                          data: ISMT_QuyetDinh_QuanLyHocPhan_Sub
                        ) => {
                          return (
                            <Box
                              sx={{ display: "flex", justifyContent: "center" }}
                            >
                              <Button
                                onClick={() => {
                                  field.onChange(
                                    subs
                                      .filter((x) => x !== data)
                                      ?.map((g, index) => {
                                        return {
                                          g,
                                          index: index + 1,
                                        };
                                      })
                                  );
                                }}
                                leadingVisual={TrashIcon}
                              />
                            </Box>
                          );
                        },
                      },
                    ]}
                  />
                );
              }}
            />
          </Box>
        </Box>
        <ModalActions>
          <Button
            text="Đóng"
            size="medium"
            onClick={() => {
              dispatch(mainActions.CLOSE_EDIT_MODAL(undefined));
            }}
          />
          <Button
            text={quanLyHocPhanEditing?.quyet_dinh.id ? "Cập nhật" : "Thêm mới"}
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

export default QuanLyHocPhanEditModal;
