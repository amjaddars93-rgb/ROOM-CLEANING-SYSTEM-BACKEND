const User=require("../schema/roomCleaningSchema")
const userRegister=async(req,res)=>{
    try {
        const {name,phone,email}=req.body;
    if(!name ||!phone ||!email){
        return res.status(400).json({message:"All failed are required"})
    }

    const user=await User.create({
        name,
        phone,
        email,


    })
    if(!user){
        return res.status(400).json({message:"User not Created"})
    }
    return res.status(201).json({message:"User created successfuly!!"})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message})
    }

}

const userUpdate = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "user not found" });
    }

    return res.status(200).json({message:"User Updated successfuly"})

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const userdelted = async (req, res) => {
  try {
    const { id } = req.params;

    const delted = await User.findByIdAndDelete(
      id,
      req.body,
      { new: true }
    );

    if (!delted) {
      return res.status(404).json({ message: "user not found" });
    }


     return res.status(200).json({message:"User delted successfuly"})
    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};





module.exports={userRegister,userUpdate,userdelted}
