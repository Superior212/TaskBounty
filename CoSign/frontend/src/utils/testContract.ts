// Test utility to verify contract connection
import { TASKBONUTY_ADDRESS, TASKBONUTY_ABI } from "../contracts/TaskBounty";

export const testContractConnection = async () => {
  try {
    console.log("Contract Address:", TASKBONUTY_ADDRESS);
    console.log("ABI Length:", TASKBONUTY_ABI.length);
    console.log(
      "ABI Functions:",
      TASKBONUTY_ABI.filter((item) => item.type === "function").length
    );
    return true;
  } catch (error) {
    console.error("Contract test failed:", error);
    return false;
  }
};

