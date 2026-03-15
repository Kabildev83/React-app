import { useEffect, useState } from "react";
import { CButton, CSmartTable } from "@coreui/react-pro";
import EmployeeService from "../Services/HomeService/employeeservice";
import { CSmartPagination } from '@coreui/react-pro'
import { CRow, CCol } from '@coreui/react'
import { cilCloudDownload } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import '../Custom.css';

const Employee = () => {
  const [data, setData] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    GetEmployeeData(currentPage, itemsPerPage);
  }, [currentPage, itemsPerPage]);

  const GetEmployeeData = async (page, size) => {
    try {
      const apiResponse =
        await EmployeeService.getInstance().GetEmployeeData(
          page,
          size,
          "EmployeeID",
          "desc"
        );

      if (apiResponse.isValidResponse()) {
        setData(apiResponse.data?.data || []);
        setTotalRecords(apiResponse.data?.totalRecords || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "employeeName", label: "Employee Name" },
    { key: "department", label: "Department" },
    { key: "location", label: "Location" },
    {
      key: "createDate",
      label: "Joining Date",
      _cell: (item) =>
        new Date(item.createDate).toLocaleDateString(),
    },
  ];

  const exportExcel = async () => {
 try {
        await EmployeeService.getInstance().ExportExcel(
          currentPage,
          itemsPerPage,
          "EmployeeID",
          "desc"
        );
    } catch (err) {
      console.error(err);
    } 
  }

   const exportPdf = async () => {
 try {
        await EmployeeService.getInstance().ExportPdf(
          currentPage,
          itemsPerPage,
          "EmployeeID",
          "desc"
        );
    } catch (err) {
      console.error(err);
    } 
  }

return (
  <div className="smart-table-grid">
  <div className="smart-table">
      <CSmartTable
        items={data}
        columns={columns}
        columnSorter
        loading={loading}
        itemsPerPage={data.length}
        tableProps={{
          bordered: true,
          hover: true,
          striped: false,
          className: "employee-table",
        }}
      />
  </div>
  <div className="table-footer">
      <GridFooter
      pageIndex={currentPage}
      pageSize={itemsPerPage}
      totalRecords={totalRecords}
      pagerSize={[5, 10, 20, 50]}
      onPageChange={setCurrentPage}
      onPageSizeChange={setItemsPerPage}
    />
    </div>
<div className="d-flex justify-content-between mt-2">
  <CButton color="success" size="sm" onClick={exportExcel}>
  Export Excel
</CButton>

<CButton className="btn-purple" size="sm" onClick={exportPdf}>
  Export Pdf
</CButton>
</div>
    </div>
);
};

export function GridFooter({
  pageIndex,
  pageSize,
  totalRecords,
  pagerSize,
  onPageChange,
  onPageSizeChange,
  showOnlyRecordsCount = false,
  isPagination = true,
}) {

  const startRecord =
    totalRecords === 0
      ? 0
      : (pageIndex - 1) * pageSize + 1;

  const endRecord =
    totalRecords === 0
      ? 0
      : Math.min(pageIndex * pageSize, totalRecords);

  const totalPages =
    totalRecords === 0
      ? 1
      : Math.ceil(totalRecords / pageSize);

  return (
    <>
      {isPagination && (
        <div className="footer-pagination">

          <CRow className="align-items-center gx-3">

            {/* Pagination */}
            {!showOnlyRecordsCount && (
              <CCol
                xs={12}
                md={4}
                className="d-flex justify-content-center justify-content-md-start mb-2 mb-md-0"
              >
                <CSmartPagination
                  activePage={pageIndex}
                  pages={totalPages}
                  limit={3}
                  onActivePageChange={(page) => onPageChange(page)}
                />
              </CCol>
            )}

            {/* Record Count */}
            <CCol
              xs={12}
              md={4}
              className="text-center mb-2 mb-md-0"
            >
              <span className="record-count-text">
                {totalRecords === 0
                  ? "No records found"
                  : `Showing ${startRecord} - ${endRecord} of ${totalRecords} records`}
              </span>
            </CCol>

            {/* Items per page */}
            {!showOnlyRecordsCount && (
              <CCol
                xs={12}
                md={4}
                className="d-flex justify-content-center justify-content-md-end"
              >
                <div className="d-flex align-items-center gap-2">

                  <span className="d-none d-sm-inline">
                    Items per page:
                  </span>

                  <select
                    className="form-select footer-page-size-select"
                    value={pageSize}
                    onChange={(e) => {
                      onPageChange(1)
                      onPageSizeChange(parseInt(e.target.value))
                    }}
                  >
                    {pagerSize.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>

                </div>
              </CCol>
            )}

          </CRow>

        </div>
      )}
    </>
  );
}


export default Employee;
