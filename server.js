// schema.js
const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  email: {
    type: Boolean,
    default: true
  },
  sms: {
    type: Boolean,
    default: false
  }
}, { _id: false }); // no separate id for nested object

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
    type: NotificationSchema,
    default: () => ({}) // ensures default object created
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
    default: () => ({}) // ensures preferences object exists
  }
}, {
  timestamps: true
});

const UserPreferences = mongoose.model('UserPreferences', UserPreferencesSchema);

module.exports = UserPreferences;
