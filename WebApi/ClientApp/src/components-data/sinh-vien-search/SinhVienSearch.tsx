// import { SearchIcon } from "@primer/octicons-react";
// import TextInput from "../../components-ui/text-input";
// import { IMyTextInputProps } from "../../components-ui/text-input/TextInput";
// import { useEffect, useState } from "react";
// import { useDebounce } from "use-debounce";
// // import { ISinhVienSearchRespone } from "../../model/respone/sinh-vien/ISinhVienSearchRespone";
// // import { sinhVienApi } from "../../api/category/sinhVienApi";
// import { ActionList, AnchoredOverlay, Box } from "@primer/react";
// import Text from "../../components-ui/text";
// // import { IStuHoSoSinhVienViewModel } from "../../model/respone/category/IStuHoSoSinhVienViewModel";
// // import { useLayoutState } from "../../hooks/useLayoutState";
// interface ISinhVienSearchProps extends IMyTextInputProps {
//   anchorComponent?: React.ReactNode;
//   onSinhVienSelected: (data: IStuHoSoSinhVienViewModel) => void;
//   is_nhap_hoc?: boolean;
// }
// const SinhVienSearch = (props: ISinhVienSearchProps) => {
//   const [searchKey, setSearchKey] = useState<string>("");
//   const searchKeyDelayed = useDebounce(searchKey, 300)[0];
//   const [searchData, setSearchData] = useState<ISinhVienSearchRespone>();
//   const [isOpenOverlay, setIsOpenOverlay] = useState(false);
//   // const { nam_nhap_hoc } = useLayoutState();
//   useEffect(() => {
//     if (searchKeyDelayed) {
//       handleSearchAsync();
//     }
//   }, [searchKeyDelayed]);
//   const handleSearchAsync = async () => {
//     const res = await sinhVienApi.Search({
//       page_index: 0,
//       page_size: 10,
//       search_key: searchKeyDelayed,
//       // nam_nhap_hoc: props.is_nhap_hoc ? nam_nhap_hoc : 0,
//     });
//     if (res.is_success) {
//       setSearchData(res.data);
//     }
//   };

//   return (
//     <Box>
//       <AnchoredOverlay
//         open={isOpenOverlay}
//         onClose={() => {
//           setIsOpenOverlay(false);
//         }}
//         overlayProps={{
//           role: "dialog",
//           "aria-modal": true,
//           "aria-label": "User Card Overlay",
//         }}
//         focusZoneSettings={{
//           disabled: true,
//         }}
//         renderAnchor={(anchorProps) => {
//           return (
//             <Box
//               {...anchorProps}
//               onClick={() => {
//                 setIsOpenOverlay(true);
//               }}
//             >
//               {props.anchorComponent ? (
//                 props.anchorComponent
//               ) : (
//                 <TextInput
//                   trailingVisual={SearchIcon}
//                   placeholder="Tìm kiếm sinh viên theo mã, họ tên"
//                   sx={{
//                     borderRadius: "100px",
//                     ...props.sx,
//                   }}
//                 />
//               )}
//             </Box>
//           );
//         }}
//       >
//         <Box
//           sx={{
//             height: 600,
//             overflowY: "auto",
//             width: "400px",
//           }}
//         >
//           <Box
//             sx={{
//               width: "100%",
//               p: 3,
//               display: "flex",
//               flexDirection: "column",
//             }}
//           >
//             <Box>
//               <TextInput
//                 trailingVisual={SearchIcon}
//                 placeholder="Tìm kiếm sinh viên theo mã, họ tên"
//                 sx={{
//                   borderRadius: "100px",
//                 }}
//                 onChange={(e) => {
//                   setSearchKey(e.target.value);
//                   if (e.target.value) {
//                     setIsOpenOverlay(true);
//                   } else {
//                     // setIsOpenOverlay(false)
//                   }
//                 }}
//                 block
//               />
//             </Box>

//             <Box sx={{ pt: 2 }}>
//               {searchData && (
//                 <Box>
//                   <Box sx={{ color: "fg.muted", display: "flex", p: 2 }}>
//                     <Box
//                       sx={{
//                         fontWeight: 600,
//                       }}
//                     >
//                       Tổng số: {searchData.total_count}
//                     </Box>
//                   </Box>
//                   <ActionList variant="full" showDividers>
//                     {searchData.data.map((sv) => {
//                       return (
//                         <ActionList.Item
//                           key={sv.id_sv}
//                           onSelect={() => {
//                             props.onSinhVienSelected(sv);
//                             setIsOpenOverlay(false);
//                           }}
//                         >
//                           <Box
//                             sx={{ display: "flex", flexDirection: "column" }}
//                           >
//                             <Box sx={{ display: "flex", fontSize: "14px" }}>
//                               <Box sx={{ flex: 1 }}>
//                                 <Text
//                                   text={sv.ho_ten}
//                                   sx={{ fontWeight: 600 }}
//                                 />
//                               </Box>
//                               <Box>
//                                 <Text
//                                   text={sv.ma_sv}
//                                   sx={{ fontWeight: 600, color: "fg.muted" }}
//                                 />
//                               </Box>
//                             </Box>
//                           </Box>
//                           {!props.is_nhap_hoc ? (
//                             <>
//                               {" "}
//                               <Box sx={{ color: "fg.muted" }}>
//                                 Lớp: {sv.ten_lop} - Khóa học {sv.khoa_hoc}
//                               </Box>
//                             </>
//                           ) : (
//                             <>
//                               <Box sx={{ color: "fg.muted" }}>
//                                 Năm nhập học: {sv.nam_nhap_hoc} - Đợt nhập học{" "}
//                                 {sv.dot_nhap_hoc}
//                               </Box>
//                             </>
//                           )}

//                           <Box sx={{ color: "fg.muted" }}>
//                             Chuyên ngành {sv.chuyen_nganh}
//                           </Box>
//                           <Box sx={{ color: "fg.muted" }}>Hệ {sv.ten_he}</Box>
//                         </ActionList.Item>
//                       );
//                     })}
//                   </ActionList>
//                 </Box>
//               )}
//             </Box>
//           </Box>
//         </Box>
//       </AnchoredOverlay>
//     </Box>
//   );
// };

// export default SinhVienSearch;
import React from 'react'

const SinhVienSearch = () => {
  return (
    <div>
      
    </div>
  )
}

export default SinhVienSearch

