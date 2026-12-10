import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type WeekSelectorProps = {
  SelectedWeek: number;
  SetSelectedWeek: (week: number) => void;
};

export default function WeekSelector({
  SelectedWeek,
  SetSelectedWeek,
}: WeekSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const weekItems = Array.from({ length: 53 }, (_, i) => i + 1).map(
    (week) => (
      <Picker.Item key={week} label={`Week ${week}`} value={week} />
    )
  );

  return (
    <View style={styles.container}>
      {Platform.OS === 'ios' ? (
        <>
          <Pressable
            style={styles.button}
            onPress={() => setIsOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={`Select week, current week ${SelectedWeek}`}
          >
            <Text style={styles.buttonText}>Week {SelectedWeek} ▾</Text>
          </Pressable>

          <Modal
            visible={isOpen}
            transparent
            animationType="slide"
            onRequestClose={() => setIsOpen(false)}
          >
            <View style={styles.modalContainer}>
              <Pressable
                style={StyleSheet.absoluteFill}
                onPress={() => setIsOpen(false)}
                accessibilityLabel="Close week selector"
              />

              <View style={styles.sheet}>
                <Pressable
                  style={styles.doneButton}
                  onPress={() => setIsOpen(false)}
                >
                  <Text style={styles.doneText}>Klaar</Text>
                </Pressable>

                <Picker
                  selectedValue={SelectedWeek}
                  onValueChange={(value) => SetSelectedWeek(value)}
                  style={styles.iosPicker}
                >
                  {weekItems}
                </Picker>
              </View>
            </View>
          </Modal>
        </>
      ) : (
        <View style={styles.androidPickerContainer}>
          <Picker
            selectedValue={SelectedWeek}
            onValueChange={(value) => SetSelectedWeek(value)}
            mode="dropdown"
            style={styles.androidPicker}
          >
            {weekItems}
          </Picker>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  label: {
    fontSize: 16,
    marginRight: 12,
  },
  button: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonText: {
    fontSize: 16,
    color: '#222',
    fontWeight: '700',
  },
  androidPickerContainer: {
    width: 150,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  androidPicker: {
    width: '100%',
    height: 50,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 24,
  },
  doneButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  doneText: {
    color: '#007aff',
    fontSize: 16,
    fontWeight: '600',
  },
  iosPicker: {
    height: 216,
  },
});
