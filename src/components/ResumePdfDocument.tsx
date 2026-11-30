import React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/score";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontFamily: "Helvetica",
    fontSize: 10.5,
    color: "#111827",
    lineHeight: 1.45,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#E2E0D8",
    paddingBottom: 10,
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 3,
  },
  headline: {
    fontSize: 11,
    color: "#4B5563",
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#B45309",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  expHeader: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 2,
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 2,
  },
});

export function ResumePdfDocument({ resume }: { resume: ResumeData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{resume.fullName}</Text>
          <Text style={styles.headline}>
            {resume.headline} | {resume.location}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Summary</Text>
          <Text>{resume.summary}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          <Text>{resume.education}</Text>
        </View>

        {resume.experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience &amp; Projects</Text>
            {resume.experience.map((exp, i) => (
              <View key={i} style={{ marginBottom: 6 }}>
                <Text style={styles.expHeader}>
                  {exp.title} — {exp.org} ({exp.duration})
                </Text>
                {exp.bullets.map((b, j) => (
                  <Text key={j} style={styles.bullet}>
                    • {b}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <Text>{resume.skills.join("  •  ")}</Text>
        </View>

        {resume.achievement ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Achievement</Text>
            <Text>{resume.achievement}</Text>
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
