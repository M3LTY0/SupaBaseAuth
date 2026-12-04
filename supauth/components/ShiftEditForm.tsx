// Form an admin uses to edit one shift. Used on the Admin screen.

import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { Control, Controller, FieldErrors, useForm } from 'react-hook-form';
import { styles } from '../styles/formStyles';
import { shiftSchema, ShiftFormValues } from '../schemas/schemas';
import { Shift, ShiftStatus } from '../lib/employeeData';

type Props = {
  shift: Shift;
  onSave: (updated: Shift) => void;
  onCancel: () => void;
};

type TextFieldName = 'date' | 'startTime' | 'endTime' | 'role' | 'location';

export default function ShiftEditForm({ shift, onSave, onCancel }: Props) {
  const { control, handleSubmit, formState: { errors, isValid } } = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftSchema),
    mode: 'onChange',
    defaultValues: {
      date: shift.date,
      startTime: shift.startTime,
      endTime: shift.endTime,
      role: shift.role,
      location: shift.location,
      status: shift.status,
    },
  });

  const onSubmit = (values: ShiftFormValues) => {
    onSave({ ...shift, ...values });
  };

  return (
    <View style={local.form}>
      <Field control={control} errors={errors} name="date" label="Date" placeholder="YYYY-MM-DD" />

      <View style={local.row}>
        <View style={local.half}>
          <Field control={control} errors={errors} name="startTime" label="Start" placeholder="09:00" />
        </View>

        <View style={local.half}>
          <Field control={control} errors={errors} name="endTime" label="End" placeholder="17:00" />
        </View>
      </View>

      <Field control={control} errors={errors} name="role" label="Role" placeholder="Front Desk" />
      <Field control={control} errors={errors} name="location" label="Location" placeholder="Downtown Branch" />

      <Text style={styles.formLabel}>Status</Text>

      <Controller
        control={control}
        name="status"
        render={({ field: { onChange, value } }) => (
          <View style={local.row}>
            {(['upcoming', 'completed'] as ShiftStatus[]).map((option) => (
              <TouchableOpacity
                key={option}
                style={[local.statusButton, value === option && local.statusButtonActive]}
                onPress={() => onChange(option)}
                accessibilityRole="button"
                accessibilityState={{ selected: value === option }}
              >
                <Text style={[local.statusText, value === option && local.statusTextActive]}>
                  {option === 'upcoming' ? 'Upcoming' : 'Completed'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton, local.flex]}
          onPress={onCancel}
        >
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.primaryButton, local.flex, !isValid && styles.disabledButton]}
          onPress={() => handleSubmit(onSubmit)()}
          disabled={!isValid}
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Labelled text input with its validation error message.
function Field({ control, errors, name, label, placeholder }: {
  control: Control<ShiftFormValues>;
  errors: FieldErrors<ShiftFormValues>;
  name: TextFieldName;
  label: string;
  placeholder: string;
}) {
  const [focused, setFocused] = useState(false);
  const error = errors[name];

  return (
    <View style={styles.formGroup}>
      <Text style={styles.formLabel}>{label}</Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, focused && styles.inputFocused, error && styles.inputError]}
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              onBlur();
            }}
            autoCapitalize="none"
          />
        )}
      />

      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  );
}

const local = StyleSheet.create({
  form: {
    paddingTop: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  half: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  statusButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusButtonActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  statusTextActive: {
    color: '#ffffff',
  },
});
