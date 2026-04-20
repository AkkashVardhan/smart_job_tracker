import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { STATUSES, PLATFORMS, LOCATION_TYPES } from '../utils/helpers';

const schema = yup.object({
  company:       yup.string().required('Company name is required'),
  role:          yup.string().required('Job role is required'),
  appliedDate:   yup.string().required('Applied date is required'),
  location:      yup.string(),
  salaryRange:   yup.string(),
  platform:      yup.string(),
  status:        yup.string().oneOf(STATUSES),
  interviewDate: yup.string(),
  notes:         yup.string().max(500, 'Notes must be 500 characters or less'),
});

const defaultValues = {
  company:       '',
  role:          '',
  location:      'Remote',
  salaryRange:   '',
  platform:      'LinkedIn',
  status:        'Applied',
  appliedDate:   new Date().toISOString().split('T')[0],
  interviewDate: '',
  notes:         '',
};

function FormField({ label, error, children, required }) {
  return (
    <div>
      <label className="label">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

function AddApplication() {
  const navigate = useNavigate();
  const { addApplication } = useApplications();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 400)); // simulate async
    addApplication(data);
    navigate('/applications');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/applications" className="inline-flex items-center gap-2 text-dark-400 hover:text-white text-sm mb-4 transition-colors">
          ← Back to Applications
        </Link>
        <h1 className="text-2xl font-bold text-white">Add Application</h1>
        <p className="text-dark-400 text-sm mt-1">Track a new job application in your pipeline</p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit(onSubmit)}
        className="glass-card p-6 space-y-5"
      >
        {/* Company + Role */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Company Name" error={errors.company?.message} required>
            <input
              {...register('company')}
              className="input-field"
              placeholder="e.g. Google"
            />
          </FormField>
          <FormField label="Job Role" error={errors.role?.message} required>
            <input
              {...register('role')}
              className="input-field"
              placeholder="e.g. Frontend Engineer"
            />
          </FormField>
        </div>

        {/* Location + Platform */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Location Type" error={errors.location?.message}>
            <select {...register('location')} className="input-field">
              {LOCATION_TYPES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </FormField>
          <FormField label="Application Platform" error={errors.platform?.message}>
            <select {...register('platform')} className="input-field">
              {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </FormField>
        </div>

        {/* Status + Salary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Status" error={errors.status?.message}>
            <select {...register('status')} className="input-field">
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </FormField>
          <FormField label="Salary Range" error={errors.salaryRange?.message}>
            <input
              {...register('salaryRange')}
              className="input-field"
              placeholder="e.g. $90k - $120k"
            />
          </FormField>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Applied Date" error={errors.appliedDate?.message} required>
            <input {...register('appliedDate')} type="date" className="input-field" />
          </FormField>
          <FormField label="Interview Date" error={errors.interviewDate?.message}>
            <input {...register('interviewDate')} type="date" className="input-field" />
          </FormField>
        </div>

        {/* Notes */}
        <FormField label="Notes" error={errors.notes?.message}>
          <textarea
            {...register('notes')}
            rows={3}
            className="input-field resize-none"
            placeholder="Any notes about this application, recruiter contact, next steps..."
          />
        </FormField>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1 justify-center"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </span>
            ) : '✅ Add Application'}
          </button>
          <Link to="/applications" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </motion.form>
    </div>
  );
}

export default AddApplication;
