'use client';

import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';
import type { ReportStructuredJSON } from '@/lib/reports/types';

const BLUE = '#2563eb';
const DARK = '#111827';
const GRAY = '#6b7280';
const LIGHT_GRAY = '#9ca3af';
const GREEN = '#16a34a';
const GREEN_BG = '#dcfce7';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const RED = '#dc2626';
const RED_BG = '#fee2e2';
const PURPLE = '#7c3aed';
const PURPLE_BG = '#f3e8ff';
const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: DARK,
  },

  // Cover header
  coverHeader: {
    backgroundColor: BLUE,
    padding: 24,
    marginBottom: 0,
    marginLeft: -36,
    marginTop: -36,
    marginRight: -36,
    paddingBottom: 20,
  },
  coverLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  coverTitle: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  coverStudent: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 2,
  },
  coverDate: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.6)',
  },

  // Score summary bar
  scoreBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    padding: 16,
    marginLeft: -36,
    marginRight: -36,
    marginTop: 0,
  },
  scoreBarItem: {
    flex: 1,
    alignItems: 'center',
    paddingRight: 12,
  },
  scoreBarItemLast: {
    flex: 1,
    alignItems: 'center',
  },
  scoreBarLabel: {
    fontSize: 8,
    color: LIGHT_GRAY,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreBarValue: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: DARK,
  },
  scoreBarSub: {
    fontSize: 8,
    color: LIGHT_GRAY,
  },
  scoreBarDivider: {
    width: 1,
    backgroundColor: '#e2e8f0',
    marginRight: 12,
  },

  // Content
  content: {
    paddingTop: 12,
  },

  // Section
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 20,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    color: DARK,
  },

  // Dimension card
  dimCard: {
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    overflow: 'hidden',
  },
  dimCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    paddingBottom: 10,
  },
  dimName: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: DARK,
    flex: 1,
  },
  dimScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dimScore: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: GRAY,
  },
  bandBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bandHigh: { backgroundColor: GREEN_BG, color: GREEN },
  bandMedium: { backgroundColor: AMBER_BG, color: AMBER },
  bandLow: { backgroundColor: RED_BG, color: RED },

  // Score bar in dimension
  scoreBarBg: {
    height: 4,
    backgroundColor: '#f1f5f9',
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 2,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: 4,
    borderRadius: 2,
  },

  dimBody: {
    padding: 12,
    paddingTop: 0,
  },
  dimSummary: {
    fontSize: 9.5,
    color: '#4b5563',
    lineHeight: 1.6,
    marginBottom: 10,
  },

  // Two column grid
  gridRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  gridCol: {
    flex: 1,
  },
  gridLabel: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: DARK,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridLabelDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginRight: 5,
  },
  gridItem: {
    fontSize: 9,
    color: '#4b5563',
    lineHeight: 1.5,
    marginLeft: 10,
    marginBottom: 2,
  },

  // Advice box
  adviceBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: BLUE,
  },
  adviceLabel: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: BLUE,
    marginBottom: 4,
  },
  adviceText: {
    fontSize: 9,
    color: '#1e40af',
    lineHeight: 1.5,
  },

  // Action steps
  stepRow: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'flex-start',
  },
  stepNum: {
    width: 16,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: INDIGO,
  },
  stepText: {
    flex: 1,
    fontSize: 9,
    color: '#4b5563',
    lineHeight: 1.5,
  },

  // Overall section
  overallCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  overallSummary: {
    fontSize: 10,
    color: '#4b5563',
    lineHeight: 1.6,
    marginBottom: 14,
  },
  overallGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  overallGridCol: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 6,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  overallGridTitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 6,
  },
  overallGridItem: {
    fontSize: 8.5,
    color: '#4b5563',
    lineHeight: 1.4,
    marginLeft: 8,
    marginBottom: 2,
  },

  // Encouragement
  encouragementBox: {
    backgroundColor: PURPLE_BG,
    borderRadius: 6,
    padding: 12,
    marginTop: 12,
    borderLeftWidth: 3,
    borderLeftColor: PURPLE,
  },
  encouragementText: {
    fontSize: 10,
    color: '#6b21a8',
    fontStyle: 'italic',
    lineHeight: 1.5,
  },

  // Cross insight
  insightCard: {
    backgroundColor: '#faf5ff',
    borderRadius: 8,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e9d5ff',
  },
  insightTitle: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: PURPLE,
    marginBottom: 6,
  },
  insightDesc: {
    fontSize: 9.5,
    color: '#581c87',
    lineHeight: 1.5,
  },

  // Footer
  footer: {
    marginTop: 30,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginLeft: -36,
    marginRight: -36,
    marginBottom: -36,
    paddingLeft: 36,
    paddingRight: 36,
    paddingBottom: 12,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  footerText: {
    fontSize: 7.5,
    color: LIGHT_GRAY,
  },
});

function getBandStyle(band: string) {
  switch (band) {
    case 'high': return styles.bandHigh;
    case 'medium': return styles.bandMedium;
    case 'low': return styles.bandLow;
    default: return styles.bandMedium;
  }
}

function getBandLabel(band: string): string {
  switch (band) {
    case 'high': return 'Strong';
    case 'medium': return 'Developing';
    case 'low': return 'Needs Attention';
    default: return band;
  }
}

function getBandColor(band: string): string {
  switch (band) {
    case 'high': return GREEN;
    case 'medium': return AMBER;
    case 'low': return RED;
    default: return GRAY;
  }
}

function ScoreBarInline({ score, max = 30, band }: { score: number; max?: number; band: string }) {
  const percent = Math.round((score / max) * 100);
  const color = getBandColor(band);
  return (
    <View style={styles.scoreBarBg}>
      <View style={[styles.scoreBarFill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

function DimensionSection({ dimension }: { dimension: ReportStructuredJSON['dimensions'][0] }) {
  const percent = Math.round((dimension.raw_score / 30) * 100);

  return (
    <View style={styles.dimCard}>
      <View style={styles.dimCardHeader}>
        <Text style={styles.dimName}>{dimension.name}</Text>
        <View style={styles.dimScoreRow}>
          <Text style={styles.dimScore}>{dimension.raw_score}/30 ({percent}%)</Text>
          <Text style={[styles.bandBadge, getBandStyle(dimension.band)]}>
            {getBandLabel(dimension.band)}
          </Text>
        </View>
      </View>

      <ScoreBarInline score={dimension.raw_score} band={dimension.band} />

      <View style={styles.dimBody}>
        <Text style={styles.dimSummary}>{dimension.summary}</Text>

        <View style={styles.gridRow}>
          <View style={styles.gridCol}>
            <View style={styles.gridLabel}>
              <View style={[styles.gridLabelDot, { backgroundColor: GREEN }]} />
              <Text>Strengths</Text>
            </View>
            {dimension.strengths.map((s, i) => (
              <Text key={i} style={styles.gridItem}>+ {s}</Text>
            ))}
          </View>
          <View style={styles.gridCol}>
            <View style={styles.gridLabel}>
              <View style={[styles.gridLabelDot, { backgroundColor: AMBER }]} />
              <Text>Growth Areas</Text>
            </View>
            {dimension.challenges.map((c, i) => (
              <Text key={i} style={styles.gridItem}>+ {c}</Text>
            ))}
          </View>
        </View>

        <View style={styles.adviceBox}>
          <Text style={styles.adviceLabel}>Improvement Advice</Text>
          <Text style={styles.adviceText}>{dimension.advice}</Text>
        </View>

        <View style={styles.gridLabel}>
          <View style={[styles.gridLabelDot, { backgroundColor: INDIGO }]} />
          <Text>Action Steps</Text>
        </View>
        {dimension.action_steps.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <Text style={styles.stepNum}>{i + 1}.</Text>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ReportDocument({ report }: { report: ReportStructuredJSON }) {
  const assessmentTitle = report.assessment_code === 'pda'
    ? 'Personality Development Assessment'
    : 'Emotional Balance Assessment';

  const generatedDate = new Date(report.generated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const avgScore = report.dimensions.length > 0
    ? Math.round(report.dimensions.reduce((sum, d) => sum + d.raw_score, 0) / report.dimensions.length)
    : 0;

  const highCount = report.dimensions.filter((d) => d.band === 'high').length;
  const medCount = report.dimensions.filter((d) => d.band === 'medium').length;
  const lowCount = report.dimensions.filter((d) => d.band === 'low').length;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Cover Header */}
        <View style={styles.coverHeader}>
          <Text style={styles.coverLabel}>Vidyaloop Assessment Engine</Text>
          <Text style={styles.coverTitle}>{assessmentTitle} Report</Text>
          <Text style={styles.coverStudent}>
            {report.student_name}
            {report.age ? ` · Age ${report.age}` : ''}
            {report.school_name ? ` · ${report.school_name}` : ''}
          </Text>
          <Text style={styles.coverDate}>Generated: {generatedDate}</Text>
        </View>

        {/* Score Summary Bar */}
        <View style={styles.scoreBarContainer}>
          <View style={styles.scoreBarItem}>
            <Text style={styles.scoreBarLabel}>Average Score</Text>
            <Text style={styles.scoreBarValue}>{avgScore}/30</Text>
          </View>
          <View style={styles.scoreBarDivider} />
          <View style={styles.scoreBarItem}>
            <Text style={styles.scoreBarLabel}>Dimensions</Text>
            <Text style={styles.scoreBarValue}>{report.dimensions.length}</Text>
          </View>
          <View style={styles.scoreBarDivider} />
          <View style={styles.scoreBarItem}>
            <Text style={styles.scoreBarLabel}>Strong</Text>
            <Text style={[styles.scoreBarValue, { color: GREEN }]}>{highCount}</Text>
          </View>
          <View style={styles.scoreBarDivider} />
          <View style={styles.scoreBarItem}>
            <Text style={styles.scoreBarLabel}>Developing</Text>
            <Text style={[styles.scoreBarValue, { color: AMBER }]}>{medCount}</Text>
          </View>
          <View style={styles.scoreBarItemLast}>
            <Text style={styles.scoreBarLabel}>Needs Focus</Text>
            <Text style={[styles.scoreBarValue, { color: RED }]}>{lowCount}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Dimension Reports */}
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: BLUE }]} />
            <Text style={styles.sectionTitle}>Dimension Reports</Text>
          </View>

          {report.dimensions.map((dim) => (
            <DimensionSection key={dim.code} dimension={dim} />
          ))}

          {/* Overall Snapshot */}
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: INDIGO }]} />
            <Text style={styles.sectionTitle}>Overall Snapshot</Text>
          </View>

          <View style={styles.overallCard}>
            <Text style={styles.overallSummary}>{report.overall.summary}</Text>

            <View style={styles.overallGrid}>
              <View style={styles.overallGridCol}>
                <Text style={[styles.overallGridTitle, { color: GREEN }]}>Strongest Areas</Text>
                {report.overall.strongest_areas.map((area, i) => (
                  <Text key={i} style={styles.overallGridItem}>+ {area}</Text>
                ))}
              </View>
              <View style={styles.overallGridCol}>
                <Text style={[styles.overallGridTitle, { color: AMBER }]}>Growth Areas</Text>
                {report.overall.growth_areas.map((area, i) => (
                  <Text key={i} style={styles.overallGridItem}>+ {area}</Text>
                ))}
              </View>
            </View>

            <View style={[styles.overallGrid, { marginTop: 8 }]}>
              <View style={styles.overallGridCol}>
                <Text style={[styles.overallGridTitle, { color: BLUE }]}>Recommended Focus</Text>
                {report.overall.recommended_focus.map((focus, i) => (
                  <Text key={i} style={styles.overallGridItem}>+ {focus}</Text>
                ))}
              </View>
              <View style={styles.overallGridCol}>
                <Text style={[styles.overallGridTitle, { color: PURPLE }]}>Encouragement</Text>
                <Text style={[styles.overallGridItem, { fontStyle: 'italic' }]}>
                  &ldquo;{report.overall.encouragement}&rdquo;
                </Text>
              </View>
            </View>
          </View>

          {/* Cross Dimension Insight */}
          {report.cross_dimension_insight && (
            <View style={styles.insightCard}>
              <Text style={styles.insightTitle}>{report.cross_dimension_insight.title}</Text>
              <Text style={styles.insightDesc}>{report.cross_dimension_insight.description}</Text>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              This report is for educational and developmental purposes only. It is not a clinical diagnosis.
            </Text>
            <Text style={[styles.footerText, { marginTop: 4 }]}>
              Vidyaloop Assessment Engine | {assessmentTitle}
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export function PdfDownloadButton({ report }: { report: ReportStructuredJSON }) {
  const fileName = `${report.assessment_code}_report_${report.student_name.replace(/\s+/g, '_')}.pdf`;

  return (
    <PDFDownloadLink
      document={<ReportDocument report={report} />}
      fileName={fileName}
    >
      {({ loading }) => (
        <button
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white font-medium rounded-lg hover:bg-white/30 transition-colors disabled:opacity-50 text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {loading ? 'Generating...' : 'Download PDF'}
        </button>
      )}
    </PDFDownloadLink>
  );
}
