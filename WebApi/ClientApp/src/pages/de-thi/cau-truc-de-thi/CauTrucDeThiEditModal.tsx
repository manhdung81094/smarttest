import React, { useEffect } from "react";
import { useState } from "react";
import {
  Box,
  Checkbox,
  FormControl,
  Radio,
  RadioGroup,
  Select,
  Textarea,
  useConfirm,
} from "@primer/react";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import TextInput from "../../../components-ui/text-input";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { rootActions } from "../../../state/actions/rootActions";
import { Controller, useForm } from "react-hook-form";
import ModalActions from "../../../components-ui/modal/ModalActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import ComboboxMauDeThi from "../../../components-data/combobox-maudethi";
import ComboboxKieuHienThi from "../../../components-data/combobox-kieuhienthi";
import ChonCauHoiModal from "./ChonCauHoiModal";
import { ISMT_CauTrucDeThi_Vm } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Vm";
import { TrashIcon } from "@primer/octicons-react";
import DataTable from "../../../components-ui/data-table/DataTable";
import { ISMT_CauTrucDe_Section } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Section";
import ComboboxTypeAnswer from "../../../components-data/combobox-typeanswer";
import ComboboxMonHoc from "../../../components-data/mon-hoc/combobox-monhoc";
import { NotifyHelper } from "../../../helpers/toast";

const mainActions = rootActions.deThi.cauTrucDeThi;

const CauTrucDethiEditModal = () => {
  const confirm = useConfirm();
  const dispatch = useAppDispatch();
  const { cauTrucDeThiEditing, status, isShowChonCauHoiModal, sectionData } =
    useAppSelector((x) => x.deThi.cauTrucDeThi);

  const [section, setSection] = useState<ISMT_CauTrucDe_Section[]>([]);
  const [chonCauHoiSectionIdx, setChonCauHoiSectionIdx] = useState<
    number | null
  >(null);
  const [idMon, setIdMon] = useState(0);
  const [isDungTaiLieu, setIsDungTaiLieu] = useState("0");

  const [isTronDeThi, setIsTronDeThi] = useState(true);

  useEffect(() => {
    if (cauTrucDeThiEditing?.id) {
      dispatch(mainActions.LOAD_SECTION_DATA_START(cauTrucDeThiEditing.id));
      setIsDungTaiLieu(
        cauTrucDeThiEditing?.is_dungtailieu === false ? "0" : "1"
      );
      setIdMon(cauTrucDeThiEditing?.id_mon ?? 0);
      setIsTronDeThi(!cauTrucDeThiEditing?.is_trondethi);
    } else {
      dispatch(mainActions.CLEAR_SECTION_DATA(undefined));
    }
  }, [cauTrucDeThiEditing]);

  useEffect(() => {
    if (sectionData) {
      setSection(sectionData);
    }
  }, [sectionData]);

  useEffect(() => {
    console.log(idMon);
  }, [idMon]);

  const handleAddSection = () => {
    setSection((prev) => {
      const newSections = [
        ...prev,
        {
          row_number: prev.length + 1,
          note: "",
          score: 1,
          so_cau_hoi: 0,
          total_question: 0,
          is_fixed: false,
          type_answer: 0,
          data_table: [
            {
              id_chude: 0,
              ten_chude: "",
              id_nhomcauhoi: 0,
              id_mucdo: 0,
              muc_tri_nang_name: "",
              so_cau: 0,
              tong_so_cau: 0,
              order: 0,
              // status: true,
            },
          ],
        },
      ];
      return newSections;
    });
  };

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
  } = useForm<ISMT_CauTrucDeThi_Vm>({
    defaultValues: {
      ...cauTrucDeThiEditing,
    },
  });

  const hasEmptySection = () => {
    return section.some((s) => {
      const emptyData =
        s.data_table.length === 1 &&
        s.data_table[0].id_chude === 0 &&
        s.data_table[0].ten_chude === "" &&
        s.data_table[0].id_nhomcauhoi === 0 &&
        s.data_table[0].id_mucdo === 0 &&
        s.data_table[0].muc_tri_nang_name === "" &&
        s.data_table[0].so_cau === 0 &&
        s.data_table[0].tong_so_cau === 0;

      if (emptyData || s.data_table.length === 0) {
        NotifyHelper.Error(`Phần ${s.row_number} không có câu hỏi nào`);
        return true;
      }
      return false;
    });
  };

  const onSubmit = (data: any) => {
    const { ...rest } = data;

    if (hasEmptySection()) {
      return; // Prevent submission if any section is empty
    }

    const filteredSections = section.filter((s) => {
      return !(
        s.data_table.length === 1 &&
        s.data_table[0].id_chude === 0 &&
        s.data_table[0].ten_chude === "" &&
        s.data_table[0].id_nhomcauhoi === 0
      );
    });

    const totalSoCauHoi = filteredSections.reduce((total, section) => {
      const sectionTotal = section.data_table.reduce(
        (sum, item) => sum + Number(item.so_cau),
        0
      );
      return total + sectionTotal;
    }, 0);

    const temp = {
      ...rest,
      id_mon: data.id_mon ?? 0,
      name: data.name ?? "",
      id_maudethi: data.id_maudethi ?? 1,
      is_dungtailieu: isDungTaiLieu === "0" ? false : true,
      note: data.note ?? "",
      id_kieuhienthi: data.id_kieuhienthi ?? 1,
      is_trondethi: data.is_trondethi ?? false,
      duration: data.duration ?? 0,
      so_cau_hoi: totalSoCauHoi,
      order: data.order ?? 0,
      status: data.status ?? true,
    };

    delete temp.section;

    dispatch(
      mainActions.SAVE_START({
        cauTrucDe: temp,
        section: filteredSections,
      })
    );
  };

  const handleSetQuestionTable = (sectionIdx: number, data: any) => {
    const updatedData = data.map((item: any, idx: number) => ({
      ...item,
      order: idx + 1,
    }));

    setSection((prev) => {
      let sum = 0;
      const total_question = data.reduce((sum: number, d: any) => {
        return sum + Number(d.so_cau);
      }, 0);
      const newSections = prev.map((section, idx) =>
        idx === sectionIdx
          ? {
              ...section,
              so_cau_hoi: total_question,
              total_question,
              data_table: updatedData,
            }
          : section
      );
      return newSections;
    });
  };

  const removeQuestionTableRow = async (idx: number, ten_chude: string) => {
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa dữ liệu này?",
        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      setSection((prev) =>
        prev.map((sectionItem, idx) => {
          if (idx !== idx) return sectionItem;

          const updatedDataTable = sectionItem.data_table.filter(
            (row) => row.ten_chude !== ten_chude
          );

          const newTotalQuestion = updatedDataTable.reduce(
            (sum, row) => sum + Number(row.so_cau),
            0
          );

          return {
            ...sectionItem,
            data_table: updatedDataTable,
            total_question: newTotalQuestion,
            so_cau_hoi: newTotalQuestion,
          };
        })
      );
    }
  };

  const handleRemoveSection = async (indexToRemove: number) => {
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa phần này?",
        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      setSection((prevSections: any) =>
        prevSections.filter((_: any, index: any) => index !== indexToRemove)
      );
    }
  };

  const handleOnChangeMon = async (id: number) => {
    if (section.length > 0) {
      if (
        await confirm({
          title: "Lưu ý",
          content:
            "Bạn có chắc chắn muốn thay đổi môn này? Dữ liệu thành phần câu hỏi sẽ thay đổi",
          cancelButtonContent: "Không thay đổi",
          confirmButtonContent: "Thay đổi",
          confirmButtonType: "danger",
        })
      ) {
        setIdMon(id);
        setSection([]);
      }
    }
  };

  return (
    <Modal
      isOpen={true}
      title={cauTrucDeThiEditing?.id ? "Chỉnh sửa" : "Thêm mới"}
      onClose={() => {
        dispatch(mainActions.CLOSE_EDIT_MODAL(undefined));
      }}
      sx={{ width: "1000px", maxWidth: "90vw" }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "10px 0",
          }}
        >
          {!cauTrucDeThiEditing?.id && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px 0",
              }}
            ></Box>
          )}
          <Box
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
            }}
          >
            <FormControl>
              <FormControl.Label>Tên cấu trúc đề</FormControl.Label>
              <TextInput
                register={register}
                errors={errors}
                required
                name="name"
                width={200}
                validateMessage="Vui lòng Tên cấu trúc đề"
              />
            </FormControl>
            <Controller
              control={control}
              name="id_maudethi"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Mẫu đề thi</FormControl.Label>
                  <ComboboxMauDeThi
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
              name="is_dungtailieu"
              rules={{}}
              defaultValue={false}
              render={({ field }) => (
                <FormControl>
                  <RadioGroup
                    name="is_dungtailieu"
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                  >
                    <FormControl.Label>Dùng tài liệu khi thi</FormControl.Label>
                    <FormControl>
                      <Radio
                        value="0"
                        checked={isDungTaiLieu === "0"}
                        onChange={(e) => setIsDungTaiLieu(e.target.value)}
                      />
                      <FormControl.Label>Không được phép</FormControl.Label>
                    </FormControl>
                    <FormControl>
                      <Radio
                        value="1"
                        checked={isDungTaiLieu === "1"}
                        onChange={(e) => setIsDungTaiLieu(e.target.value)}
                      />
                      <FormControl.Label>
                        Cho phép sử dụng tài liệu
                      </FormControl.Label>
                    </FormControl>
                  </RadioGroup>
                </FormControl>
              )}
            />
          </Box>

          <Box>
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
          </Box>

          <Box
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr 1fr",
              mt: 2,
              alignItems: "flex-end",
            }}
          >
            <Controller
              control={control}
              name="id_kieuhienthi"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <Text
                    text="Kiểu hiển thị"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      fontWeight: "bold",
                    }}
                  ></Text>
                  <ComboboxKieuHienThi
                    value={field.value}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                    }}
                  />
                </FormControl>
              )}
            />

            <Controller
              name="duration"
              control={control}
              rules={{
                required: "Vui lòng nhập thời gian",
                min: { value: 1, message: "Thời gian phải lớn hơn 0" },
              }}
              render={({ field }) => {
                return (
                  <FormControl>
                    <Text
                      text="Thời gian (phút)"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "bold",
                      }}
                    ></Text>
                    <TextInput
                      register={register}
                      errors={errors}
                      required
                      width={"150px"}
                      name="duration"
                      type="number"
                      defaultValue={60}
                      min={1}
                      validateMessage="Vui lòng nhập thời gian"
                    />
                  </FormControl>
                );
              }}
            />

            {/* <Controller
              control={control}
              name="status"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Tính điểm từng phần</FormControl.Label>
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => {
                      field.onChange(e.target.checked);
                    }}
                  />
                </FormControl>
              )}
            /> */}
            <Controller
              control={control}
              name="is_trondethi"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Trộn cả đề</FormControl.Label>
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => {
                      field.onChange(e.target.checked);
                      setIsTronDeThi(!e.target.checked);
                    }}
                  />
                </FormControl>
              )}
            />
          </Box>
          <Box
            width={1}
            sx={{ display: "flex", gap: 2, alignItems: "flex-end" }}
          >
            <Controller
              control={control}
              name="id_mon"
              rules={{}}
              render={({ field }) => (
                <FormControl>
                  <FormControl.Label>Môn học</FormControl.Label>
                  <ComboboxMonHoc
                    {...field}
                    onValueChanged={(value: number) => {
                      field.onChange(value);
                      handleOnChangeMon(value);
                    }}
                  />
                </FormControl>
              )}
            />
            <Button
              text="Thêm thành phần"
              variant="primary"
              size="small"
              disabled={!watch("id_mon")}
              onClick={() => {
                handleAddSection();
              }}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {section.map((s, idx) => (
              <Box
                sx={{
                  width: "100%",
                  background: "#f2f2f25e",
                  p: 3,
                  border: "1px solid #ccc",
                  borderRadius: 2,
                }}
                key={idx}
              >
                <Controller
                  control={control}
                  name="section"
                  rules={{}}
                  render={({ field }) => {
                    return (
                      <Box>
                        {/* section 1 */}
                        <Box
                          sx={{
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr 1fr",
                          }}
                        >
                          <Box>
                            <Text
                              text="Phần"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                            <TextInput
                              type="number"
                              register={register}
                              name={`section[${idx}].row_number`}
                              defaultValue={section[idx].row_number ?? 1}
                              min={1}
                              onChange={(e) => {
                                const value = Number(e.target.value);
                                const newSections = [...section];
                                newSections[idx] = {
                                  ...newSections[idx],
                                  row_number: value,
                                };
                                setSection(newSections);
                              }}
                            />
                          </Box>
                          <Box>
                            <Text
                              text="Hệ số điểm"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                            <TextInput
                              type="number"
                              register={register}
                              name={`section[${idx}].score`}
                              defaultValue={section[idx].score ?? 1}
                              min={1}
                              onChange={(e) => {
                                const value = Number(e.target.value);
                                const newSections = [...section];
                                newSections[idx] = {
                                  ...newSections[idx],
                                  score: value,
                                };
                                setSection(newSections);
                              }}
                            />
                          </Box>
                          {isTronDeThi && (
                            <Box>
                              <Text
                                text="Cố định"
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  fontWeight: "bold",
                                }}
                              ></Text>
                              <Checkbox
                                checked={s?.is_fixed ?? false}
                                onChange={(e) => {
                                  const newSections = [...section];
                                  newSections[idx] = {
                                    ...newSections[idx],
                                    is_fixed: e.target.checked,
                                  };
                                  setSection(newSections);
                                }}
                              />
                            </Box>
                          )}
                        </Box>
                        <Box
                          sx={{
                            width: "100%",
                            marginTop: "20px",
                          }}
                        >
                          <Textarea
                            rows={3}
                            block
                            name={`section[${idx}].note`}
                            defaultValue={section[idx].note ?? ""}
                            onChange={(e) => {
                              const value = e.target.value;
                              setSection((prevSections) =>
                                prevSections.map((sectionItem, sectionIdx) => {
                                  if (sectionIdx !== idx) return sectionItem;

                                  return {
                                    ...sectionItem,
                                    note: value,
                                  };
                                })
                              );
                            }}
                          />
                        </Box>
                        {/* section 2 */}

                        {/* section 3 */}
                        <Box
                          sx={{
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr 1fr",
                            marginTop: "10px",
                          }}
                        >
                          <Box
                            sx={{
                              width: "100%",
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr 1fr",
                            }}
                          >
                            <Text
                              text="Loại"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                            <ComboboxTypeAnswer
                              value={s.type_answer}
                              onValueChanged={(value: number) => {
                                setSection((prevSections) =>
                                  prevSections.map(
                                    (sectionItem, sectionIdx) => {
                                      if (sectionIdx !== idx)
                                        return sectionItem;

                                      return {
                                        ...sectionItem,
                                        type_answer: value,
                                        so_cau_hoi: 0,
                                        data_table: [],
                                      };
                                    }
                                  )
                                );
                                // field.onChange(value);
                              }}
                            />
                          </Box>
                          <Box
                            sx={{
                              width: "100%",
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr 1fr",
                            }}
                          >
                            <Text
                              text="Số câu hỏi"
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                            {/* <TextInput
                              register={register}
                              name={`section[${idx}.so_cau_hoi]`}
                              width={"100px"}
                              type="number"
                              defaultValue={section[idx].so_cau_hoi ?? 0}
                              value={section[idx]?.so_cau_hoi ?? 0}
                              min={0}
                              max={section[idx]?.so_cau_hoi ?? 0}
                              onChange={(e) => {
                                const value = Number(e.target.value);
                                setSection((prevSections) =>
                                  prevSections.map(
                                    (sectionItem, sectionIdx) => {
                                      return {
                                        ...sectionItem,
                                        so_cau_hoi: value,
                                      };
                                    }
                                  )
                                );
                              }}
                            /> */}
                            <Text
                              text={`${section[idx]?.so_cau_hoi ?? 0}`}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                          </Box>

                          <Box
                            sx={{
                              width: "100%",
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr 1fr",
                            }}
                          >
                            <Button
                              text="Chọn câu hỏi"
                              variant="primary"
                              size="small"
                              disabled={!s.type_answer}
                              sx={{ width: "250px" }}
                              onClick={() => {
                                setChonCauHoiSectionIdx(idx);
                                dispatch(
                                  mainActions.SHOW_CHON_CAU_HOI_MODAL(undefined)
                                );
                              }}
                            />

                            <Button
                              variant="danger"
                              sx={{
                                ":hover:not([disabled])": {
                                  bg: "btn.danger.hoverBg",
                                },
                                marginLeft: "10px",
                              }}
                              size="small"
                              leadingVisual={TrashIcon}
                              onClick={() => handleRemoveSection(idx)}
                            >
                              Xóa phần
                            </Button>
                          </Box>
                        </Box>
                        {isShowChonCauHoiModal &&
                          chonCauHoiSectionIdx !== null && (
                            <Box
                              sx={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                zIndex: 1000,
                                backgroundColor: "white",
                                padding: "20px",
                                borderRadius: "8px",
                              }}
                            >
                              {/* Content for selecting questions goes here */}
                              <ChonCauHoiModal
                                sectionIdx={chonCauHoiSectionIdx}
                                setQuestionTable={handleSetQuestionTable}
                                existingData={
                                  section[chonCauHoiSectionIdx]?.data_table ||
                                  []
                                }
                                allSectionsData={section} // Pass all sections
                                typeAnswer={s.type_answer}
                                idMon={idMon || watch("id_mon")}
                              />
                            </Box>
                          )}

                        {/* section 3 */}

                        {/* section 4 */}
                        <Box sx={{ width: "100%" }}>
                          <DataTable
                            data={s.data_table ?? []}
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
                                dataField: "order",
                                align: "center",
                                width: "100px",
                                cellRender: (data: any) => {
                                  const selectData = Array.from(
                                    { length: s.data_table.length },
                                    (_, i) => i + 1
                                  );

                                  return s.is_fixed ? (
                                    <Select
                                      value={data.order}
                                      onChange={(e) => {
                                        const value = e.target.value;
                                        setSection((prevSections) =>
                                          prevSections.map(
                                            (sectionItem, sectionIdx) => {
                                              if (sectionIdx !== idx)
                                                return sectionItem;

                                              return {
                                                ...sectionItem,
                                                data_table:
                                                  sectionItem.data_table.map(
                                                    (row) =>
                                                      row === data
                                                        ? {
                                                            ...row,
                                                            order:
                                                              Number(value),
                                                          }
                                                        : row
                                                  ),
                                              };
                                            }
                                          )
                                        );
                                      }}
                                      width="100%"
                                      sx={{ textAlign: "center" }}
                                    >
                                      {selectData.map((option: any) => (
                                        <Select.Option
                                          key={option}
                                          value={option}
                                        >
                                          {option}
                                        </Select.Option>
                                      ))}
                                    </Select>
                                  ) : (
                                    <Text text={`${data.order}`} />
                                  );
                                },
                              },
                              {
                                caption: "Tên",
                                dataField: "ten_chude",
                                align: "center",
                                cellRender: (data: any) => {
                                  return (
                                    <Text
                                      text={`${data.ten_chude}-${data.muc_tri_nang_name}`}
                                    />
                                  );
                                },
                              },
                              {
                                caption: "Số câu hỏi",
                                dataField: "",
                                align: "center",
                                cellRender: (data: any) => {
                                  return (
                                    <Text
                                      text={`${data.so_cau}/${data.tong_so_cau}`}
                                    />
                                  );
                                },
                              },
                              {
                                caption: "Điểm",
                                dataField: "",
                                align: "center",
                                cellRender: (data: any) => {
                                  return (
                                    <Text text={`${s.score * data.so_cau}`} />
                                  );
                                },
                              },
                              {
                                caption: "#",
                                dataField: "",
                                width: "150px",
                                cellRender: (data: any) => {
                                  return (
                                    <Box
                                      sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                      }}
                                    >
                                      <Button
                                        onClick={() =>
                                          removeQuestionTableRow(
                                            idx,
                                            data.ten_chude
                                          )
                                        }
                                        leadingVisual={TrashIcon}
                                      />
                                    </Box>
                                  );
                                },
                              },
                            ]}
                          />
                        </Box>
                        {/* section 4 */}
                      </Box>
                    );
                  }}
                />
              </Box>
            ))}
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
            text={cauTrucDeThiEditing?.id ? "Cập nhật" : "Thêm mới"}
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

export default CauTrucDethiEditModal;
