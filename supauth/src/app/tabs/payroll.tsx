import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../../styles/formStyles';
import {
  payStubs,
  shifts,
  HOURLY_RATE,
  shiftHours,
  formatDate,
  formatMoney,
} from '../../../lib/employeeData';

export default function Payroll() {
  // Current pay period: hours from completed shifts not yet paid out.
  const currentHours = shifts
    .filter((shift) => shift.status === 'completed')
    .reduce((total, shift) => total + shiftHours(shift.startTime, shift.endTime), 0);
  const estimatedGross = currentHours * HOURLY_RATE;

  const latestStub = payStubs[0];
  const latestNet = latestStub.grossPay - latestStub.deductions;

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={local.content}>
        <Text style={styles.title}>Payroll</Text>
        <Text style={styles.formDescription}>Your pay summary and recent pay stubs.</Text>

        {/* Next payment */}
        <View style={[styles.card, local.section]}>
          <Text style={styles.secondaryText}>Next payment · {formatDate(latestStub.payDate)}</Text>
          <Text style={local.bigAmount}>{formatMoney(latestNet)}</Text>
          <Text style={styles.secondaryText}>
            {formatMoney(latestStub.grossPay)} gross − {formatMoney(latestStub.deductions)} deductions
          </Text>
        </View>

        {/* Current pay period */}
        <View style={[styles.card, local.section]}>
          <Text style={styles.heading}>Current pay period</Text>
          <View style={local.statRow}>
            <View style={local.stat}>
              <Text style={styles.secondaryText}>Hours worked</Text>
              <Text style={styles.subtitle}>{currentHours}</Text>
            </View>
            <View style={local.stat}>
              <Text style={styles.secondaryText}>Hourly rate</Text>
              <Text style={styles.subtitle}>{formatMoney(HOURLY_RATE)}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.spaceBetween}>
            <Text style={styles.bodyText}>Estimated gross pay</Text>
            <Text style={[styles.bodyText, styles.boldText]}>{formatMoney(estimatedGross)}</Text>
          </View>
          <Text style={styles.helperText}>Final amount is confirmed when the period closes.</Text>
        </View>

        {/* Pay stub history */}
        <Text style={[styles.heading, local.historyHeading]}>Recent pay stubs</Text>
        <View style={local.historyCard}>
          {payStubs.map((stub, index) => (
            <View
              key={stub.id}
              style={[local.stubRow, index === payStubs.length - 1 && local.lastRow]}
            >
              <View style={styles.listItemContent}>
                <Text style={styles.listItemTitle}>Paid {formatDate(stub.payDate)}</Text>
                <Text style={styles.listItemDescription}>
                  {formatDate(stub.periodStart)} – {formatDate(stub.periodEnd)} · {stub.hours} hrs
                </Text>
              </View>
              <Text style={[styles.bodyText, styles.boldText]}>
                {formatMoney(stub.grossPay - stub.deductions)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const local = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },
  section: {
    marginTop: 16,
  },
  bigAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#15803d',
    marginVertical: 4,
  },
  statRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  stat: {
    flex: 1,
  },
  historyHeading: {
    marginTop: 24,
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  stubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingRight: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
});
