const mongoose = require('mongoose');

const getModel = (modelName) => mongoose.models[modelName];

const createResourceItem = async (modelName, data) => {
  const model = getModel(modelName);
  if (!model) throw Object.assign(new Error(`Modelo ${modelName} não encontrado.`), { status: 400 });
  return model.create(data);
};

const readAllResources = async (modelName) => {
  const model = getModel(modelName);
  if (!model) throw Object.assign(new Error(`Modelo ${modelName} não encontrado.`), { status: 400 });
  return model.find({});
};

const readResourceById = async (modelName, id) => {
  const model = getModel(modelName);
  if (!model) throw Object.assign(new Error(`Modelo ${modelName} não encontrado.`), { status: 400 });
  return model.findById(id).exec();
};

const updateResourceItem = async (modelName, id, data) => {
  const model = getModel(modelName);
  if (!model) throw Object.assign(new Error(`Modelo ${modelName} não encontrado.`), { status: 400 });
  return model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

const deleteResourceItem = async (modelName, id) => {
  const model = getModel(modelName);
  if (!model) throw Object.assign(new Error(`Modelo ${modelName} não encontrado.`), { status: 400 });
  return model.deleteOne({ _id: id });
};

module.exports = {
  createResourceItem,
  readAllResources,
  readResourceById,
  updateResourceItem,
  deleteResourceItem,
};
