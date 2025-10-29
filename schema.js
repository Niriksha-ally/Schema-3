// schema.js
require('dotenv').config();
const mongoose = require('mongoose');

const NotificationsSchema = new mongoose.Schema({
  email: {
    type: Boolean,
    default: true,
    required: true
  },
  sms: {
    type: Boolean,
    default: false,
    required: true
  }
}, { _id: false });

const PreferencesSchema = new mongoose.Schema({
  theme: {
    type: String,
    enum: ['light', 'dark'],
    default: 'light'
  },
  language: {
    type: String,
    default: 'en'
  },
  notifications: {
    type: NotificationsSchema,
    default: () => ({}) // ensures nested defaults apply
  }
}, { _id: false });

const UserPreferencesSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'username is required'],
    unique: true,
    trim: true
  },
  preferences: {
    type: PreferencesSchema,
    required: [true, 'preferences object is required'],
    default: () => ({}) // empty object will be filled with nested defaults
  }
}, {
  timestamps: true
});

const UserPreferences = mongoose.model('UserPreferences', UserPreferencesSchema);

module.exports = UserPreferences;
