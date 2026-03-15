import apiclient from "../apiclient";

class EmployeeService {
  constructor() {
    this.basePath = "/api/HomeController"; // full path including Login
  }

  static _instance = null;
  static getInstance() {
    if(!EmployeeService._instance){
      EmployeeService._instance = new EmployeeService();
    }
    return EmployeeService._instance;
  }
  
 GetEmployeeData = (pageNumber, pageSize, sortColumn, sortDirection) => {
    return apiclient.get(`${this.basePath}/GetEmployeeData?pageNumber=${pageNumber}&pageSize=${pageSize}&sortColumn=${sortColumn}&sortDirection=${sortDirection}`)
  };

   GetImages = () => {
    return apiclient.get(`${this.basePath}/getImages`)
  };

  UploadImages = (formData) => {
    return apiclient.post(
      `${this.basePath}/uploadImages`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" }
      }
    );
  }

ExportExcel = async (pageNumber, pageSize, sortColumn, sortDirection) => {
  const response = await apiclient.get(
    `${this.basePath}/ExportExcel`,
    {
      pageNumber,
      pageSize,
      sortColumn,
      sortDirection
    },
    {
      responseType: "blob"
    }
  );

  // response.data is already a blob
  const url = window.URL.createObjectURL(response.data);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Employees.xlsx";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

ExportPdf = async (pageNumber, pageSize, sortColumn, sortDirection) => {

  const response = await apiclient.get(
    `${this.basePath}/ExportPdf`,
    {
      pageNumber,
      pageSize,
      sortColumn,
      sortDirection
    },
    {
      responseType: "blob"
    }
  );

  // response.data is already a blob
  const url = window.URL.createObjectURL(response.data);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Employees.pdf";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

  }

export default EmployeeService;