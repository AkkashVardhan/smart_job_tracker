import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { STATUSES, PLATFORMS, LOCATION_TYPES } from '../utils/helpers';
import { CompanyAvatar } from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';

const schema = yup.object({
  company:       yup.string().required('Company name is required'),
  role:          yup.string().required('Job role is required'),
  appliedDate:   yup.string().required('Applied date is required'),
  location:      yup.string(),
  salaryRange:   yup.string(),
  platform:      yup.string(),
  status:        yup.string().oneOf(STATUSES),
  interviewDate: yup.string(),
  notes:         yup.string().max(500),
});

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

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getApplication, updateApplication, deleteApplication, toggleBookmark } = useApplications();

  const app = getApplication(id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (app) {
      reset({
        company:       app.company,
        role:          app.role,
        location:      app.location,
        salaryRange:   app.salaryRange,
        platform:      app.platform,
        status:        app.status,
        appliedDate:   app.appliedDate,
        interviewDate: app.interviewDate || '',
        notes:         app.notes || '',
      });
    }
  }, [app, reset]);

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-white font-semibold text-xl mb-2">Application not found</h2>
        <Link to="/applications" className="btn-primary mt-4">← Back to Applications</Link>
      </div>
    );
  }

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 400));
    updateApplication(id, data);
    navigate('/applications');
  };

  const handleDelete = () => {
    if (window.confirm(`Delete application for ${app.company}?`)) {
      deleteApplication(id);
      navigate('/applications');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/applications" className="inline-flex items-center gap-2 text-dark-400 hover:text-white text-sm mb-4 transition-colors">
          ← Back to Applications
        </Link>

        {/* App preview header */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <CompanyAvatar domain={app.domain} company={app.company} size="lg" />
            <div>
              <h1 className="text-xl font-bold text-white">{app.company}</h1>
              <p className="text-dark-400 text-sm mt-0.5">{app.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={app.status} />
            <button
              onClick={() => toggleBookmark(id)}
              className={`w-9 h-9 flex items-center justify-center rounded-xl border transition-all ${
                app.bookmarked
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                  : 'bg-dark-700 border-dark-600/50 text-dark-400'
              }`}
            >
              🔖
            </button>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit(onSubmit)}
        className="glass-card p-6 space-y-5"
      >
        <h2 className="text-white font-semibold">Edit Details</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Company Name" error={errors.company?.message} required>
            <input {...register('company')} className="input-field" />
          </FormField>
          <FormField label="Job Role" error={errors.role?.message} required>
            <input {...register('role')} className="input-field" />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Location Type">
            <select {...register('location')} className="input-field">
              {LOCATION_TYPES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </FormField>
          <FormField label="Platform">
            <select {...register('platform')} className="input-field">
              {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Status">
            <select {...register('status')} className="input-field">
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </FormField>
          <FormField label="Salary Range">
            <input {...register('salaryRange')} className="input-field" placeholder="e.g. $90k - $120k" />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Applied Date" error={errors.appliedDate?.message} required>
            <input {...register('appliedDate')} type="date" className="input-field" />
          </FormField>
          <FormField label="Interview Date">
            <input {...register('interviewDate')} type="date" className="input-field" />
          </FormField>
        </div>

        <FormField label="Notes" error={errors.notes?.message}>
          <textarea
            {...register('notes')}
            rows={3}
            className="input-field resize-none"
            placeholder="Notes about this application..."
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
            ) : '✏️ Save Changes'}
          </button>
          <Link to="/applications" className="btn-secondary">Cancel</Link>
          <button type="button" onClick={handleDelete} className="btn-danger">
            🗑️ Delete
          </button>
        </div>
      </motion.form>
    </div>
  );
}

export default EditApplication;
