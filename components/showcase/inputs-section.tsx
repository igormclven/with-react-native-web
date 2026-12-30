'use client'

import { useState } from 'react'
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native'

import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

export function InputsSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [newsletter, setNewsletter] = useState(false)
  const [submitted, setSubmitted] = useState<string | null>(null)

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const canSubmit = name.trim().length > 0 && emailValid

  return (
    <Section
      id="inputs"
      kicker="Forms"
      title="TextInput and Switch with validation"
      description="TextInput maps to a real input and Switch renders a checkbox with role='switch', so keyboard and screen readers work without extra code."
    >
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Ada Lovelace"
            accessibilityLabel="Name"
            testID="name-input"
            style={styles.input}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="ada@example.com"
            accessibilityLabel="Email"
            testID="email-input"
            style={[
              styles.input,
              email.length > 0 && !emailValid && styles.inputError,
            ]}
          />
          {email.length > 0 && !emailValid ? (
            <Text style={styles.error} testID="email-error">
              Enter a valid email address.
            </Text>
          ) : null}
        </View>
        <View style={styles.switchRow}>
          <Switch
            value={newsletter}
            onValueChange={setNewsletter}
            accessibilityLabel="Subscribe to the newsletter"
            testID="newsletter-switch"
          />
          <Text style={styles.label}>Subscribe to the newsletter</Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Submit form"
            disabled={!canSubmit}
            onPress={() =>
              setSubmitted(
                `${name.trim()} <${email.trim()}> newsletter: ${newsletter ? 'yes' : 'no'}`,
              )
            }
            testID="submit-form"
            style={[styles.submit, !canSubmit && styles.submitDisabled]}
          >
            <Text style={styles.submitText}>Submit</Text>
          </Pressable>
        </View>
        {submitted ? (
          <Text style={styles.result} testID="form-result">
            {submitted}
          </Text>
        ) : null}
      </View>
    </Section>
  )
}

const styles = StyleSheet.create({
  form: { gap: space[4], maxWidth: 520 },
  field: { gap: space[1] },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.text,
  },
  input: {
    height: 42,
    paddingHorizontal: space[3],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: fontSize.sm,
    color: colors.text,
  },
  inputError: { borderColor: colors.danger },
  error: { fontSize: fontSize.xs, color: colors.danger },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
  },
  actions: { flexDirection: 'row' },
  submit: {
    paddingVertical: space[2] + 2,
    paddingHorizontal: space[5],
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  submitDisabled: { opacity: 0.45 },
  submitText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.primaryText,
  },
  result: {
    fontSize: fontSize.sm,
    color: colors.success,
    fontWeight: fontWeight.medium,
  },
})
