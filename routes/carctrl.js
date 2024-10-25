import Car from "../models/Car.js";

//객체 메서드
const process = {
  register: async (req, res) => {
    const car = new Car(req.body);
    const response = await car.register();
    return res.json(response);
  },
};

export default { process };
