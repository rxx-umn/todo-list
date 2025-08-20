import RequestHandler from "../request-handler";
import { ENDPOINT } from "../endpoint";

export interface Todo {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

class TodoApi extends RequestHandler {
  constructor() {
    super(ENDPOINT.TODO);
  }
}

export default new TodoApi();