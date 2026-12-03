import { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../../styles/formStyles';
import {
  Shift,
  ShiftStatus,
  shiftHours,
  formatDate,
  formatTime,
} from '../../../lib/employeeData';
import { useShifts } from '../../../lib/shifts';

type Filter = ShiftStatus;

export default function MyShifts() {
  const [filter, setFilter] = useState<Filter>('upcoming');
  const { shifts } = useShifts();

  const visibleShifts = shifts.filter((shift) => shift.status === filter);
  const upcomingHours = shifts
    .filter((shift) => shift.status === 'upcoming')
    .reduce((total, shift) => total + shiftHours(shift.startTime, shift.endTime), 0);
  const nextShift = shifts.find((shift) => shift.status === 'upcoming');

  const renderShift = ({ item }: { item: Shift }) => {
    const hours = shiftHours(item.startTime, item.endTime);
    const isUpcoming = item.status === 'upcoming';

    return (
      <View style={local.shiftCard}>
        <View style={styles.spaceBetween}>
          <Text style={styles.listItemTitle}>{formatDate(item.date)}</Text>
          <View style={[styles.badge, isUpcoming ? styles.badgeWarning : styles.badgeSuccess]}>
            <Text style={styles.badgeText}>{isUpcoming ? 'Upcoming' : 'Completed'}</Text>
          </View>
        </View>
        <Text style={styles.bodyText}>
          {formatTime(item.startTime)} – {formatTime(item.endTime)} · {hours} hrs
        </Text>
        <Text style={styles.secondaryText}>
          {item.role} · {item.location}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <FlatList
        data={visibleShifts}
        keyExtractor={(item) => item.id}
        renderItem={renderShift}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>My Shifts</Text>
            <Text style={styles.formDescription}>Your schedule for the next two weeks.</Text>

            <View style={[styles.card, local.summaryCard]}>
              <View style={local.summaryItem}>
                <Text style={styles.secondaryText}>Next shift</Text>
                <Text style={styles.heading}>
                  {nextShift ? formatDate(nextShift.date) : 'None scheduled'}
                </Text>
              </View>
              <View style={local.summaryItem}>
                <Text style={styles.secondaryText}>Upcoming hours</Text>
                <Text style={styles.heading}>{upcomingHours} hrs</Text>
              </View>
            </View>

            <View style={local.filterRow}>
              {(['upcoming', 'completed'] as Filter[]).map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[local.filterButton, filter === option && local.filterButtonActive]}
                  onPress={() => setFilter(option)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: filter === option }}
                >
                  <Text style={[local.filterText, filter === option && local.filterTextActive]}>
                    {option === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.loadingContainer}>
            <Text style={styles.secondaryText}>No {filter} shifts to show.</Text>
          </View>
        }
        contentContainerStyle={local.listContent}
      />
    </SafeAreaView>
  );
}

const local = StyleSheet.create({
  listContent: {
    paddingBottom: 24,
  },
  summaryCard: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 16,
  },
  summaryItem: {
    flex: 1,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  filterTextActive: {
    color: '#ffffff',
  },
  shiftCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
    gap: 4,
  },
});
