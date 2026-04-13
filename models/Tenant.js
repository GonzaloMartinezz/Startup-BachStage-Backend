import mongoose from 'mongoose';

const tenantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre del Tenant es obligatorio'],
    trim: true
  },
  domain: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    sparse: true
  },
  industry: {
    type: String,
    enum: ['medical', 'real_estate', 'fintech', 'legal', 'nutrition', 'other'],
    default: 'other'
  },
  status: {
    type: String,
    enum: ['active', 'suspended', 'pending'],
    default: 'active'
  },
  settings: {
    type: Map,
    of: String
  }
}, { timestamps: true });

const Tenant = mongoose.model('Tenant', tenantSchema);
export default Tenant;
