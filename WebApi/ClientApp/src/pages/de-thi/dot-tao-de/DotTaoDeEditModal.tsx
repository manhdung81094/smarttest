import { Box, Checkbox, Flash, FormControl, Textarea } from "@primer/react";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import ComboboxMonHoc from "../../../components-data/mon-hoc/combobox-monhoc";
import ComboboxToChucThi from "../../../components-data/to-chuc-thi/combobox-tochucthi";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import Text from "../../../components-ui/text";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useLayoutState } from "../../../hooks/useLayoutState";
import { useToChucThi } from "../../../hooks/useToChucThi";
import { IThongTinToChucThiRequest } from "../../../model/request/category/IThongTinToChucThiRequest";
import { IThongTinToChucThi } from "../../../model/respone/category/IThongTinToChucThi";
import { ISMT_DotTaoDe } from "../../../model/respone/de-thi/ISMT_DotTaoDe";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import { formatDate } from "../../../utils/convertDate";
import ComboboxCauTrucDe from "../../../components-data/cau-truc-de/combobox-cautrucde";
import moment from "moment";

const mainActions = rootActions.deThi.dotTaoDe;
const DotTaoDeEditModal = () => {
  const dispatch = useAppDispatch();
  const { hoc_ky, nam_hoc } = useLayoutState();
  const { dotTaoDeEditing, status } = useAppSelector((x) => x.deThi.dotTaoDe);
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setValue,
    setError,
    watch,
    control,
    formState: { errors },
  } = useForm<ISMT_DotTaoDe>({
    defaultValues: {
      ...dotTaoDeEditing,
      note: "",
    },
  });
  const request_dothi = useMemo(() => {
    return {
      hoc_ky,
      nam_hoc,
      id_mon: watch("id_mon"),
    } as IThongTinToChucThiRequest;
  }, [hoc_ky, nam_hoc, watch("id_mon")]);

  const { toChucThiDictionary } = useToChucThi(request_dothi);

  const onSubmit = (data: any) => {
    dispatch(
      mainActions.SAVE_START({
        ...data,
      })
    );
  };

  const to_chuc_thi: IThongTinToChucThi = useMemo(() => {
    return toChucThiDictionary[watch("id_thi")];
  }, [watch("id_thi")]);

  const de_this = useMemo(() => {
    const arr: string[] = [];
    const soDe = watch("so_de") | 0;
    const soHoanVi = watch("so_hoan_vi") | 0;
    const tienTo = watch("ten_de_tiento");
    const hauTo = watch("ten_de_hauto");
    const soBatDau = watch("ten_de_sobatdau") | 0;
    const doDai = watch("ten_de_dodai") | 0;
    const tongSoDe = soDe * soHoanVi;
    for (let i = 0; i < tongSoDe; i++) {
      arr.push(
        [tienTo, (i + soBatDau).toString().padStart(doDai, "0"), hauTo].join("")
      );
    }
    return arr;
  }, [
    watch("so_de"),
    watch("so_hoan_vi"),
    watch("ten_de_tiento"),
    watch("ten_de_hauto"),
    watch("ten_de_sobatdau"),
    watch("ten_de_dodai"),
  ]);

  return (
    <Modal
      isOpen={true}
      title={dotTaoDeEditing?.id ? "Chỉnh sửa" : "Thêm mới"}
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
          {!dotTaoDeEditing?.id && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px 0",
              }}
            >
              <Controller
                control={control}
                name="id_mon"
                rules={{ required: "Vui lòng lựa chọn môn học" }}
                render={({ field }) => (
                  <FormControl>
                    <FormControl.Label>Môn học</FormControl.Label>
                    <ComboboxMonHoc
                      value={field.value}
                      onValueChanged={(value: number) => {
                        field.onChange(value);
                        setValue("id_thi", undefined as unknown as number);
                      }}
                    />

                    {errors.id_mon && (
                      <FormControl.Validation variant="error">
                        {errors.id_mon.message}
                      </FormControl.Validation>
                    )}
                  </FormControl>
                )}
              />
              <Controller
                control={control}
                name="id_thi"
                rules={{ required: "Vui lòng lựa chọn đợt thi" }}
                render={({ field }) => (
                  <FormControl>
                    <FormControl.Label>Đợt thi</FormControl.Label>
                    <ComboboxToChucThi
                      request={request_dothi}
                      value={field.value}
                      onValueChanged={(value: number) => {
                        field.onChange(value);
                      }}
                    />
                    {errors.id_thi && (
                      <FormControl.Validation variant="error">
                        {errors.id_thi.message}
                      </FormControl.Validation>
                    )}
                  </FormControl>
                )}
              />
            </Box>
          )}

          {to_chuc_thi && (
            <Flash variant="default" sx={{ mt: 2 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 2fr",
                  gap: 1,
                }}
              >
                <Box>{`Học kỳ: ${to_chuc_thi.hoc_ky}`}</Box>
                <Box>{`Năm học: ${to_chuc_thi.nam_hoc}`}</Box>
                <Box>{`Ngày thi: ${moment(to_chuc_thi.ngay_thi).format(
                  "DD/MM/YYYY"
                )}`}</Box>
                <Box>{`Hệ: ${to_chuc_thi.ten_he}`}</Box>
                <Box>{`Khóa học: ${to_chuc_thi.khoahoc}`}</Box>
                <Box>{`Môn học: ${to_chuc_thi.ky_hieu} - ${to_chuc_thi.ten_mon}`}</Box>
                <Box>{`Từ tiết: ${to_chuc_thi.tu_tiet + 1}`}</Box>
                <Box>{`Đến tiết: ${
                  to_chuc_thi.tu_tiet + to_chuc_thi.so_tiet
                }`}</Box>
                <Box>{`Lần thi: ${to_chuc_thi.lan_thi}`}</Box>
              </Box>
            </Flash>
          )}
          <FormControl>
            <FormControl.Label>Tên đợt tạo đề</FormControl.Label>
            <TextInput
              register={register}
              errors={errors}
              required
              width={"300px"}
              name="ten_dottaode"
              validateMessage="Vui lòng nhập số tên đợt"
            />
          </FormControl>
          {!dotTaoDeEditing?.id && (
            <Controller
              name="id_cautrucde"
              control={control}
              rules={{ required: "Vui lòng lựa chọn cấu trúc đề" }}
              render={({ field }) => {
                return (
                  <FormControl>
                    <FormControl.Label>Cấu trúc đề</FormControl.Label>
                    <ComboboxCauTrucDe
                      value={field.value}
                      onValueChanged={(value: number) => {
                        field.onChange(value);
                      }}
                    />
                    {errors.id_cautrucde && (
                      <FormControl.Validation variant="error">
                        {errors.id_cautrucde.message}
                      </FormControl.Validation>
                    )}
                  </FormControl>
                );
              }}
            />
          )}
          <Controller
            name="note"
            control={control}
            rules={{}}
            render={({ field }) => {
              return (
                <FormControl>
                  <FormControl.Label>Ghi chú</FormControl.Label>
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
          {!dotTaoDeEditing?.id && (
            <Controller
              name="is_trungcauhoi"
              control={control}
              rules={{}}
              render={({ field }) => {
                return (
                  <FormControl>
                    <FormControl.Label>
                      Trùng câu hỏi cho các đề gốc
                    </FormControl.Label>
                    <Checkbox
                      checked={field.value}
                      onChange={(e) => {
                        field.onChange(e.target.checked);
                      }}
                    />
                  </FormControl>
                );
              }}
            />
          )}

          {!dotTaoDeEditing?.id && (
            <Box
              sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}
            >
              <FormControl>
                <FormControl.Label>Số đề thi</FormControl.Label>
                <TextInput
                  register={register}
                  errors={errors}
                  required
                  type="number"
                  name="so_de"
                  width={200}
                  validateMessage="Vui lòng nhập số đề thi"
                />
              </FormControl>
              <FormControl>
                <FormControl.Label>Số hoán vị</FormControl.Label>
                <TextInput
                  register={register}
                  errors={errors}
                  required
                  type="number"
                  name="so_hoan_vi"
                  width={200}
                  validateMessage="Vui lòng nhập Số hoán vị"
                />
              </FormControl>
            </Box>
          )}

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
            <FormControl>
              <FormControl.Label>Mã đề tiền tố</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                name="ten_de_tiento"
                width={200}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>Mã đề hậu tố</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                name="ten_de_hauto"
                width={200}
              />
            </FormControl>
            <FormControl>
              <FormControl.Label>Số bắt đầu</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                type="number"
                name="ten_de_sobatdau"
                width={200}
                validateMessage="Vui lòng nhập Số bắt đầu"
              />{" "}
            </FormControl>
            <FormControl>
              <FormControl.Label>Độ dài</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                type="number"
                name="ten_de_dodai"
                width={200}
                validateMessage="Vui lòng nhập Độ dài"
              />{" "}
            </FormControl>
          </Box>
        </Box>
        <Box sx={{ mt: 2 }}>
          {de_this.length > 0 && (
            <>
              <Text
                text="Danh sách mã đề"
                sx={{
                  fontSize: 14,
                  fontWeight: "bold",
                  mb: 1,
                  display: "block",
                }}
              />
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                {de_this.map((g, index) => {
                  return (
                    <Button
                      key={index}
                      size="large"
                      text={g}
                      sx={{ pl: 5, pr: 5 }}
                    />
                  );
                })}
              </Box>
            </>
          )}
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
            text={dotTaoDeEditing?.id ? "Cập nhật" : "Thêm và tạo đề"}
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

export default DotTaoDeEditModal;
