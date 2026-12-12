import axios from 'axios';

const API_ROOT = 
  import.meta.env.PROD
  ? "/"
  :"http://localhost:4001/";
export default axios.create({ baseURL: API_ROOT });

