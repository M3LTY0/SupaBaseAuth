import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../../styles/formStyles';
import {payStubs, shiftHours, formatDate, formatTime, formatMoney } from '../../../lib/employeeData';
import { useShifts } from '../../../lib/shifts';
import ShiftEditForm from '../../../components/ShiftEditForm';

//admin-only overview. Access is controlled in (tabs)/_layout.tsx.
//tap a shift to edit it changes show up on My Shifts and Payroll too.
export default function Admin() {
  const { shifts, updateShift } = useShifts();
  const [editingId, setEditingId] = useState<string | null>(null);

  const upcoming = shifts.filter((shift) => shift.status === 'upcoming');
  const completed = shifts.filter((shift) => shift.status === 'completed');
  const scheduledHours = upcoming.reduce(
    (total, shift) => total + shiftHours(shift.startTime, shift.endTime),
    0,
  );
  const totalPaid = payStubs.reduce((total, stub) => total + stub.grossPay - stub.deductions, 0);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={local.content}>
        <Text style={styles.title}>Admin</Text>
        <Text style={styles.formDescription}>Overview of shifts and payroll.</Text>

        <View style={[styles.card, local.statRow]}>
          <View style={local.stat}>
            <Text style={styles.secondaryText}>Upcoming shifts</Text>
            <Text style={styles.heading}>{upcoming.length}</Text>
          </View>
          <View style={local.stat}>
            <Text style={styles.secondaryText}>Scheduled hours</Text>
            <Text style={styles.heading}>{scheduledHours}</Text>
          </View>
          <View style={local.stat}>
            <Text style={styles.secondaryText}>Paid out</Text>
            <Text style={styles.heading}>{formatMoney(totalPaid)}</Text>
          </View>
        </View>

        {/* All shifts */}
        <Text style={[styles.heading, local.sectionHeading]}>
          All shifts ({upcoming.length} upcoming, {completed.length} completed)
        </Text>
        <View style={local.listCard}>
          {shifts.map((shift, index) => {
            const isUpcoming = shift.status === 'upcoming';
            const isEditing = editingId === shift.id;
            return (
              <View
                key={shift.id}
                style={[local.item, index === shifts.length - 1 && local.lastRow]}>
                <TouchableOpacity
                  style={local.row}
                  onPress={() => setEditingId(isEditing ? null : shift.id)}
                  accessibilityRole="button"
                  accessibilityHint={isEditing ? 'Closes the edit form' : 'Opens the edit form'}>
                  <View style={styles.listItemContent}>
                    <Text style={styles.listItemTitle}>
                      {formatDate(shift.date)} · {formatTime(shift.startTime)} – {formatTime(shift.endTime)}
                    </Text>
                    <Text style={styles.listItemDescription}>
                      {shift.role} - {shift.location}
                    </Text>
                  </View>
                  <View style={[styles.badge, isUpcoming ? styles.badgeWarning : styles.badgeSuccess]}>
                    <Text style={styles.badgeText}>{isUpcoming ? 'Upcoming' : 'Completed'}</Text>
                  </View>
                  <Text style={local.editLink}>{isEditing ? 'Close' : 'Edit'}</Text>
                </TouchableOpacity>
                {isEditing && (
                  <ShiftEditForm
                    shift={shift}
                    onSave={(updated) => {
                      updateShift(updated);
                      setEditingId(null);
                    }}
                    onCancel={() => setEditingId(null)}/>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const local = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },
  statRow: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    gap: 4,
  },
  sectionHeading: {
    marginBottom: 8,
  },
  listCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editLink: {
    color: '#4f46e5',
    fontSize: 14,
    fontWeight: '600',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
});
