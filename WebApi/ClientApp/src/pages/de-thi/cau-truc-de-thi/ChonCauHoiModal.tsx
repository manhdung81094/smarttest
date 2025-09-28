import { Box } from "@primer/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { chuDeApi } from "../../../api/category/chuDeApi";
import { nhomCauHoiApi } from "../../../api/cau-hoi/nhomCauHoiApi";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import Text from "../../../components-ui/text";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { ISMT_ChuDe_Vm } from "../../../model/respone/category/ISMT_ChuDe";
import { rootActions } from "../../../state/actions/rootActions";

interface ChonCauHoiModalProps {
  sectionIdx: number;
  setQuestionTable: (sectionIdx: number, data: any[]) => void;
  existingData: any[];
  allSectionsData: any[];
  typeAnswer: number;
  idMon: number;
}

const ChonCauHoiModal = ({
  sectionIdx,
  setQuestionTable,
  existingData,
  allSectionsData,
  typeAnswer,
  idMon,
}: ChonCauHoiModalProps) => {
  const dispatch = useAppDispatch();
  const { mucTriNangs } = useMucTriNang();
  const [chuDes, setChuDes] = useState<ISMT_ChuDe_Vm[]>([]);

  const getData = async () => {
    try {
      const res = await nhomCauHoiApi.SelectIdNhomCauHoi(idMon);
      if (res && res.data) {
        const request = {
          id_nhomcauhoi: res.data.id,
          type_answer: typeAnswer,
        };

        const response = await chuDeApi.SelectByTypeAnswer(request);
        if (response && response.data) {
          setChuDes(response.data);
        }
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  useEffect(() => {
    if (idMon) {
      getData();
    }
  }, [idMon]);

  useEffect(() => {
    existingData.forEach((item) => {
      setValue(`so_cau.${item.id_chude}.${item.id_mucdo}`, item.so_cau);
    });
  }, [existingData]);

  const isInOtherSections = (chuDeId: number, idMucDo: number) => {
    return allSectionsData.some(
      (section, idx) =>
        idx !== sectionIdx &&
        section.type_answer === typeAnswer &&
        section.data_table?.some((item: any) => item.id_chude === chuDeId) &&
        section.data_table?.some((item: any) => item.id_mucdo === idMucDo)
    );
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
  } = useForm<any>();

  const onSubmit = (data: any) => {
    const result: any[] = [];
    chuDes.forEach((chude: ISMT_ChuDe_Vm) => {
      mucTriNangs.forEach((item, idx) => {
        // Tính tổng số câu hỏi tối đa cho mức trí năng này
        const groupedMucTriNangs = Object.entries(
          chude.muc_tri_nangs.reduce<Record<number, number>>((acc, item) => {
            acc[item.id_muctrinang] =
              (acc[item.id_muctrinang] || 0) + item.count_question;
            return acc;
          }, {})
        ).map(([id, count]) => ({
          id_muctrinang: Number(id),
          count,
        }));
        const total_question = groupedMucTriNangs[idx]?.count ?? 0;
        const so_cau_hoi = data.so_cau?.[chude.id]?.[item.id] ?? 0;

        if (so_cau_hoi > 0) {
          result.push({
            id_chude: chude.id,
            ten_chude: chude.name,
            id_nhomcauhoi: chude.id_nhomcauhoi,
            id_mucdo: item.id,
            muc_tri_nang_name: item.name,
            so_cau: so_cau_hoi,
            tong_so_cau: total_question,
          });
        }
      });
    });

    setQuestionTable(sectionIdx, result);

    dispatch(
      rootActions.deThi.cauTrucDeThi.CLOSE_CHON_CAU_HOI_MODAL(undefined)
    );
  };
  const { height } = useWindowSize();

  return (
    <Modal
      isOpen={true}
      title={"Chọn câu hỏi"}
      onClose={() => {
        dispatch(
          rootActions.deThi.cauTrucDeThi.CLOSE_CHON_CAU_HOI_MODAL(undefined)
        );
      }}
      sx={{ width: "1200px", maxWidth: "90vw" }}
    >
      <form
        onSubmit={(e) => {
          handleSubmit(onSubmit)(e);
          e.stopPropagation();
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "10px 0",
          }}
        >
          <Box>
            <DataTable
              titleComponent={
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2, flex: "1" }}>
                    <Text text="" sx={{ fontSize: 22, fontWeight: 700 }} />
                  </Box>
                </Box>
              }
              paging={{
                pageSize: 10,
                enable: true,
                pageSizeItems: [10, 20, 30],
              }}
              emptyComponent={
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text text="Không có dữ liệu" />
                </Box>
              }
              height={`${height - 150}px`}
              data={chuDes}
              columns={[
                {
                  caption: "Tên chủ đề",
                  dataField: "name",
                  isMainColumn: true,
                  align: "left",
                  cellRender: (data: ISMT_ChuDe_Vm) => {
                    return (
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Text
                          text={"--".repeat(data.level) + " " + data.name}
                        />
                      </Box>
                    );
                  },
                },
                {
                  caption: "Mức trí năng",
                  dataField: "",
                  align: "center",
                  width: `${mucTriNangs.length * 140}px`,
                  columns: mucTriNangs.map((item, index) => {
                    return {
                      caption: item.name,
                      dataField: `muc_do_${item.id}`,
                      width: "200px",
                      align: "center",
                      cellRender: (data: ISMT_ChuDe_Vm) => {
                        const isDisabled = isInOtherSections(data.id, item.id);
                        // const isDisabled = false;

                        const groupedMucTriNangs = Object.entries(
                          data.muc_tri_nangs.reduce<Record<number, number>>(
                            (acc, item) => {
                              acc[item.id_muctrinang] =
                                (acc[item.id_muctrinang] || 0) +
                                item.count_question;
                              return acc;
                            },
                            {}
                          )
                        ).map(([id, count]) => ({
                          id_muctrinang: Number(id),
                          count,
                        }));

                        const total_question = groupedMucTriNangs[index]?.count;

                        const existingItem = existingData.find(
                          (item) =>
                            item.id_chude === data.id &&
                            item.id_mucdo === item.id
                        );

                        // Find existing question in other sections
                        const existingQuestionInfo = allSectionsData.reduce(
                          (found: any, section, idx) => {
                            // Skip current section
                            if (idx === sectionIdx) return found;

                            // Find matching question in section's data_table
                            const matchingQuestion = section.data_table?.find(
                              (tableItem: any) =>
                                tableItem.id_chude === data.id &&
                                tableItem.id_mucdo === item.id
                            );

                            if (matchingQuestion) {
                              return {
                                so_cau: matchingQuestion.so_cau,
                              };
                            }
                            return found;
                          },
                          ""
                        );

                        return (
                          <Box
                            sx={{
                              width: "100%",
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr",
                            }}
                          >
                            {isDisabled ? (
                              // Show disabled text if chude exists in other sections
                              <Text
                                text={existingQuestionInfo.so_cau ?? 0}
                                sx={{
                                  color: "gray",
                                  fontStyle: "italic",
                                  padding: "4px 8px",
                                }}
                              />
                            ) : (
                              <TextInput
                                register={register}
                                name={`so_cau.${data.id}.${item.id}`}
                                width={"60px"}
                                type="number"
                                defaultValue={existingItem?.so_cau ?? 0}
                                min={0}
                                max={total_question ?? 0}
                                onChange={(e) => {
                                  const value = Number(e.target.value);
                                  setValue(
                                    `so_cau.${data.id}.${item.id}`,
                                    value
                                  );
                                }}
                              />
                            )}
                            <Text
                              text={` / ${total_question?.toString() ?? 0}`}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                fontWeight: "bold",
                              }}
                            ></Text>
                          </Box>
                        );
                      },
                    };
                  }),
                },
              ]}
            />
          </Box>
        </Box>

        <ModalActions>
          <Button
            text="Đóng"
            size="medium"
            onClick={() => {
              dispatch(
                rootActions.deThi.cauTrucDeThi.CLOSE_CHON_CAU_HOI_MODAL(
                  undefined
                )
              );
            }}
          />
          <Button
            text={"Cập nhật"}
            variant="primary"
            size="medium"
            type="submit"
          />
        </ModalActions>
      </form>
    </Modal>
  );
};

export default ChonCauHoiModal;
