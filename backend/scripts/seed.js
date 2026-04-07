require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const ResourceType = require("../models/ResourceType");
const Building = require("../models/Building");
const Resource = require("../models/Resource");
const Facility = require("../models/Facility");
const Cupboard = require("../models/Cupboard");
const Shelf = require("../models/Shelf");
const Booking = require("../models/Booking");
const Maintenance = require("../models/Maintenance");

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany(),
    ResourceType.deleteMany(),
    Building.deleteMany(),
    Resource.deleteMany(),
    Facility.deleteMany(),
    Cupboard.deleteMany(),
    Shelf.deleteMany(),
    Booking.deleteMany(),
    Maintenance.deleteMany()
  ]);

  const [admin, approver, user] = await User.create([
    { name: "System Admin", email: "admin@darshan.ac.in", password: "Admin@123", role: "admin" },
    { name: "Resource Approver", email: "approver@darshan.ac.in", password: "Approver@123", role: "approver" },
    { name: "Student User", email: "user@darshan.ac.in", password: "User@123", role: "user" }
  ]);

  const [classroomType, labType, auditoriumType, hallType] = await ResourceType.create([
    { typeName: "Classroom" },
    { typeName: "Lab" },
    { typeName: "Auditorium" },
    { typeName: "Meeting Hall" }
  ]);

  const [mainBuilding, techBuilding] = await Building.create([
    { buildingName: "Main Academic Block", buildingNumber: "A-01", totalFloors: 5 },
    { buildingName: "Technology Block", buildingNumber: "T-02", totalFloors: 4 }
  ]);

  const [r1, r2, r3, r4] = await Resource.create([
    {
      resourceName: "Classroom C-101",
      resourceType: classroomType._id,
      building: mainBuilding._id,
      floorNumber: 1,
      description: "Smart classroom with projector"
    },
    {
      resourceName: "Computer Lab L-201",
      resourceType: labType._id,
      building: techBuilding._id,
      floorNumber: 2,
      description: "40 systems with LAN"
    },
    {
      resourceName: "Central Auditorium",
      resourceType: auditoriumType._id,
      building: mainBuilding._id,
      floorNumber: 0,
      description: "Capacity 500"
    },
    {
      resourceName: "Meeting Hall M-12",
      resourceType: hallType._id,
      building: techBuilding._id,
      floorNumber: 1,
      description: "Capacity 80"
    }
  ]);

  await Facility.create([
    { resource: r1._id, facilityName: "Projector", details: "4K projector" },
    { resource: r2._id, facilityName: "Air Conditioning", details: "Central AC" },
    { resource: r3._id, facilityName: "Audio System", details: "Surround sound" }
  ]);

  const [cupboard] = await Cupboard.create([
    { resource: r2._id, cupboardName: "Lab Storage 1", totalShelves: 4 }
  ]);

  await Shelf.create([
    { cupboard: cupboard._id, shelfNumber: 1, capacity: 30, description: "Keyboards" },
    { cupboard: cupboard._id, shelfNumber: 2, capacity: 20, description: "Routers" }
  ]);

  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const twoHoursLater = new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000);

  const [approvedBooking] = await Booking.create([
    {
      resource: r1._id,
      user: user._id,
      startDateTime: tomorrow,
      endDateTime: twoHoursLater,
      status: "approved",
      approver: approver._id
    },
    {
      resource: r4._id,
      user: user._id,
      startDateTime: new Date(tomorrow.getTime() + 3 * 60 * 60 * 1000),
      endDateTime: new Date(tomorrow.getTime() + 4 * 60 * 60 * 1000),
      status: "pending"
    }
  ]);

  await Maintenance.create([
    {
      resource: r1._id,
      maintenanceType: "Post Booking Check",
      scheduledDate: approvedBooking.endDateTime,
      status: "pending",
      notes: "Seeded maintenance alert"
    }
  ]);

  console.log("Seed data inserted successfully.");
  console.log("Admin: admin@darshan.ac.in / Admin@123");
  console.log("Approver: approver@darshan.ac.in / Approver@123");
  console.log("User: user@darshan.ac.in / User@123");

  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});