interface UserForm {
  fullName: string;
  idNumber: string;
  yob: string | number;
}

const verifyUserData = (
  userInput: UserForm,
  backendData: UserForm,
): boolean => {
  const userNames = userInput.fullName.toLowerCase().trim().split(/\s+/);
  const backendNames = backendData.fullName.toLowerCase().trim().split(/\s+/);

  //Check if all names match (order independent)
  const isNameValid =
    userNames.length === backendNames.length &&
    userNames.every((name) => backendNames.includes(name));

  //Compare ID and Year of Birth (Strict)
  const isIdValid = userInput.idNumber.trim() === backendData.idNumber.trim();
  const isYobValid = userInput.yob.toString() === backendData.yob.toString();

  return isNameValid && isIdValid && isYobValid;
};

export default verifyUserData;