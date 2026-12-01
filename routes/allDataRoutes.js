
// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // Import Models
// const User = require("../models/users");
// const Ticket = require("../models/tickets");
// const Booking = require("../models/bookings");
// const Animal = require("../models/animals");
// const Contact = require("../models/contacts");
// const Admin = require("../models/admins");

// // =====================================
// // MULTER IMAGE UPLOAD CONFIGURATION
// // =====================================

// const uploadFolder = path.join(__dirname, "../uploads");

// // Create uploads folder automatically if it does not exist
// if (!fs.existsSync(uploadFolder)) {
//   fs.mkdirSync(uploadFolder, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadFolder);
//   },

//   filename: (req, file, cb) => {
//     const uniqueName =
//       Date.now() +
//       "-" +
//       Math.round(Math.random() * 1e9) +
//       path.extname(file.originalname);

//     cb(null, uniqueName);
//   }
// });

// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|webp/;
//   const ext = allowedTypes.test(
//     path.extname(file.originalname).toLowerCase()
//   );
//   const mime = allowedTypes.test(file.mimetype);

//   if (ext && mime) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only JPG, PNG and WEBP images are allowed"));
//   }
// };

// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024
//   }
// });

// // =====================================
// // 1. GET ALL USERS
// // =====================================

// router.get("/users", async (req, res) => {
//   try {
//     const data = await User.find().select("-password");

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 2. GET ALL TICKETS
// // =====================================

// router.get("/tickets", async (req, res) => {
//   try {
//     const data = await Ticket.find();

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 3. GET ALL BOOKINGS
// // =====================================

// router.get("/bookings", async (req, res) => {
//   try {
//     const data = await Booking.find();

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 4. GET ALL ANIMALS
// // =====================================

// router.get("/animals", async (req, res) => {
//   try {
//     const data = await Animal.find().sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 5. ADD ANIMAL WITH IMAGE
// // =====================================

// router.post("/animals", upload.single("image"), async (req, res) => {
//   try {
//     const {
//       name,
//       species,
//       category,
//       habitat,
//       description,
//       status
//     } = req.body || {};

//     if (!name || !species || !category || !habitat) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, species, category and habitat are required"
//       });
//     }

//     const animal = await Animal.create({
//       name: name.trim(),
//       species: species.trim(),
//       category,
//       habitat: habitat.trim(),
//       image: req.file
//         ? `/uploads/${req.file.filename}`
//         : "",
//       description: description || "",
//       status: status || "Active"
//     });

//     res.status(201).json({
//       success: true,
//       message: "Animal added successfully",
//       data: animal
//     });

//   } catch (error) {
//     console.log("Add Animal Error:", error);

//     res.status(400).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 6. UPDATE ANIMAL
// // =====================================

// router.put("/animals/:id", async (req, res) => {
//   try {
//     const updatedAnimal = await Animal.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true
//       }
//     );

//     if (!updatedAnimal) {
//       return res.status(404).json({
//         success: false,
//         message: "Animal not found"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Animal updated successfully",
//       data: updatedAnimal
//     });

//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 7. DELETE ANIMAL
// // =====================================

// router.delete("/animals/:id", async (req, res) => {
//   try {
//     const deletedAnimal = await Animal.findByIdAndDelete(
//       req.params.id
//     );

//     if (!deletedAnimal) {
//       return res.status(404).json({
//         success: false,
//         message: "Animal not found"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Animal deleted successfully"
//     });

//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 8. GET ALL CONTACTS
// // =====================================

// router.get("/contacts", async (req, res) => {
//   try {
//     const data = await Contact.find();

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // 9. GET ALL ADMINS
// // =====================================

// router.get("/admins", async (req, res) => {
//   try {
//     const data = await Admin.find().select("-password");

//     res.status(200).json({
//       success: true,
//       count: data.length,
//       data
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// });

// // =====================================
// // EXPORT ROUTER
// // =====================================

// module.exports = router;
const express = require("express");
const router = express.Router();

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Import Models
const User = require("../models/users");
const Ticket = require("../models/tickets");
const Booking = require("../models/bookings");
const Animal = require("../models/animals");
const Contact = require("../models/contacts");
const Admin = require("../models/admins");

// ===============================
// IMAGE UPLOAD SETUP
// ===============================

const uploadFolder = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/\s+/g, "-");

    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mime = file.mimetype.toLowerCase();

  if (
    allowedTypes.test(ext) &&
    ["image/jpeg", "image/png", "image/webp"].includes(mime)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, JPEG, PNG and WEBP images are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

// ===============================
// 1. GET ALL USERS
// ===============================

router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// 2. GET ALL TICKETS
// ===============================

router.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// 3. GET ALL BOOKINGS
// ===============================

router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// 4. GET ALL ANIMALS
// ===============================

router.get("/animals", async (req, res) => {
  try {
    const animals = await Animal.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: animals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ===============================
// 5. ADD ANIMAL
// ===============================

router.post("/animals", upload.single("image"), async (req, res) => {
  try {
    const {
      animalName,
      category,
      scientificName,
      description,
      habitat,
      food,
      status
    } = req.body;

    if (!animalName || !scientificName || !category || !habitat) {
      return res.status(400).json({
        success: false,
        message:
          "Animal Name, Scientific Name, Category and Habitat are required"
      });
    }

    const animal = await Animal.create({
      animalName: animalName.trim(),
      scientificName: scientificName.trim(),
      category: category.trim(),
      description: description || "",
      habitat: habitat.trim(),
      food: food || "",
      image: req.file ? "/uploads/" + req.file.filename : "",
      status: status || "Active"
    });

    res.status(201).json({
      success: true,
      message: "Animal added successfully",
      data: animal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ===============================
// 6. UPDATE ANIMAL
// ===============================

router.put("/animals/:id", upload.single("image"), async (req, res) => {
  try {
    const {
      animalName,
      category,
      scientificName,
      description,
      habitat,
      food,
      status
    } = req.body;

    const updateData = {
      animalName,
      category,
      scientificName,
      description,
      habitat,
      food,
      status
    };

    // Remove undefined fields
    Object.keys(updateData).forEach((key) => {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    });

    // Update image only when a new image is uploaded
    if (req.file) {
      updateData.image = "/uploads/" + req.file.filename;
    }

    const animal = await Animal.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: "Animal not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Animal updated successfully",
      data: animal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ===============================
// 7. DELETE ANIMAL
// ===============================

router.delete("/animals/:id", async (req, res) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: "Animal not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Animal deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ===============================
// 8. GET ALL CONTACTS
// ===============================

router.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// 9. GET ALL ADMINS
// ===============================

router.get("/admins", async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================
// MULTER ERROR HANDLING
// ===============================

router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  next();
});

module.exports = router;