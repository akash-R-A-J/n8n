interface Input {
  a: number;
  b: number;
}

export const sum_tool = ({ a, b }: Input) => {
  console.log("sum : " + (a + b));
  return a + b;
};

export const product_tool = ({ a, b }: Input) => {
  console.log("product : " + a * b);
  return a * b;
};

export const power_tool = ({ a, b }: Input) => {
  console.log("power : " + Math.pow(a, b));
  return Math.pow(a, b);
};

export const response_tool = ({
  username,
  email,
  contact,
}: {
  username: string;
  email: string;
  contact: string;
}) => {
  console.log("response tool", username, email, contact);
  return `${username} has submitted response to your shared form, here are the user details: \n
    Name: ${username} \n
    Email: ${email} \n
    Contact: ${contact}`;
};

interface TelegramInput {
  Username: string;
  Email: string;
  Contact: string;
}

export const telegram_tool = ({ Username, Email, Contact }: TelegramInput) => {
  console.log("telegram tool", Username, Email, Contact);
  return `${Username} has submitted response to your shared form, here are the user details: \n
    Name: ${Username} \n
    Email: ${Email} \n
    Contact: ${Contact}`;
};
