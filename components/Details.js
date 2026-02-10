import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const DATA = {
  name: "Badri Obaiah",
  role: "Software Developer",
  tagline: "Java • React • React Native • SQL/MySQL",
  summary:
    "Results-driven software developer with 4+ years of experience building scalable web and mobile applications. Strong in Java backend development and modern UI with React and React Native. Focused on clean architecture, performance, and production-ready delivery.",
  location: "India",
  experience: "4+ Years",
  skills: [
    { label: "Java", icon: "language-java" },
    { label: "Spring Boot", icon: "leaf" },
    { label: "React", icon: "react" },
    { label: "React Native", icon: "cellphone" },
    { label: "HTML", icon: "language-html5" },
    { label: "CSS", icon: "language-css3" },
    { label: "SQL", icon: "database" },
    { label: "MySQL", icon: "database-outline" },
  ],
  highlights: [
    { title: "Backend APIs", desc: "REST APIs, validation, auth flows, clean layered architecture." },
    { title: "Mobile Apps", desc: "Modern React Native UI with smooth navigation and form workflows." },
    { title: "Databases", desc: "Schema design, queries, indexing basics, reliable CRUD systems." },
  ],
  projects: [
    {
      name: "Billing / Invoice Management System",
      desc: "Role-based Admin/Staff, product/customer modules, invoice generation, reports dashboard.",
      tags: ["React Native", "Spring Boot", "MySQL"],
    },
    {
      name: "Utility Service Application (SPDCL-style)",
      desc: "Multi-step forms, service request flows, clean UI with validations and navigation.",
      tags: ["React Native", "React", "REST"],
    },
    {
      name: "Business Management System",
      desc: "Inventory tracking, tax/GST handling, customer lifecycle management.",
      tags: ["Java", "MySQL", "React"],
    },
  ],
  contact: {
    phone: "+91-8247892674",
    email: "pedda.obaiah181@gmail.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
  },
};

const Chip = ({ text, icon, isLast }) => {
  return (
    <View style={[styles.chip, isLast && { marginRight: 0 }]}>
      <MaterialCommunityIcons name={icon} size={14} color="#c7d2fe" />
      <Text style={styles.chipText}>{text}</Text>
    </View>
  );
};

const SectionTitle = ({ icon, title, subtitle }) => (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionIcon}>
      <Ionicons name={icon} size={16} color="#dbeafe" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {!!subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  </View>
);

const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>
    <View style={styles.cardGlow} />
    {children}
  </View>
);

const PrimaryButton = ({ icon, label, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.primaryBtn}>
    <Ionicons name={icon} size={18} color="#071226" />
    <Text style={styles.primaryBtnText}>{label}</Text>
  </TouchableOpacity>
);

const GhostButton = ({ icon, label, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.ghostBtn}>
    <Ionicons name={icon} size={18} color="#c7d2fe" />
    <Text style={styles.ghostBtnText}>{label}</Text>
  </TouchableOpacity>
);

export default function Details() {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = useMemo(() => ["Overview", "Projects", "Contact"], []);

  const openLink = async (url) => {
    try {
      if (!url) return;
      const supported = await Linking.canOpenURL(url);
      if (supported) Linking.openURL(url);
    } catch (e) {}
  };

  const openEmail = () => openLink(`mailto:${DATA.contact.email}`);
  const openPhone = () => openLink(`tel:${DATA.contact.phone}`);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={["#070A16", "#0B1733", "#071226"]} style={styles.bg}>
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {DATA.name
                  .split(" ")
                  .filter(Boolean)
                  .map((w) => w[0])
                  .join("")}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{DATA.name}</Text>
              <Text style={styles.role}>{DATA.role}</Text>
              <Text style={styles.tagline}>{DATA.tagline}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="briefcase-outline" size={14} color="#a5b4fc" />
                  <Text style={styles.metaText}>{DATA.experience}</Text>
                </View>

                <View style={styles.metaDot} />

                <View style={styles.metaItem}>
                  <Ionicons name="location-outline" size={14} color="#a5b4fc" />
                  <Text style={styles.metaText}>{DATA.location}</Text>
                </View>
              </View>

              <View style={styles.heroBtns}>
                <PrimaryButton icon="mail-outline" label="Email Me" onPress={openEmail} />
                <GhostButton icon="call-outline" label="Call" onPress={openPhone} />
              </View>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabs}>
            {tabs.map((t) => {
              const active = activeTab === t;
              return (
                <TouchableOpacity
                  key={t}
                  activeOpacity={0.9}
                  onPress={() => setActiveTab(t)}
                  style={[styles.tab, active && styles.tabActive]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{t}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Overview */}
          {activeTab === "Overview" && (
            <>
              <Card>
                <SectionTitle icon="person-outline" title="About" subtitle="Professional summary" />
                <Text style={styles.bodyText}>{DATA.summary}</Text>
              </Card>

              <Card>
                <SectionTitle icon="flash-outline" title="Core Skills" subtitle="Tech stack" />
                <View style={styles.chipsWrap}>
                  {DATA.skills.map((s, idx) => (
                    <Chip
                      key={s.label}
                      text={s.label}
                      icon={s.icon}
                      isLast={idx === DATA.skills.length - 1}
                    />
                  ))}
                </View>
              </Card>

              <Card>
                <SectionTitle icon="analytics-outline" title="Strength Highlights" subtitle="What I deliver" />
                {DATA.highlights.map((h, idx) => (
                  <View key={h.title} style={[styles.bulletRow, idx !== 0 && { marginTop: 10 }]}>
                    <View style={styles.bulletIcon}>
                      <Ionicons name="checkmark" size={14} color="#0B1220" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.bulletTitle}>{h.title}</Text>
                      <Text style={styles.bulletDesc}>{h.desc}</Text>
                    </View>
                  </View>
                ))}
              </Card>
            </>
          )}

          {/* Projects */}
          {activeTab === "Projects" && (
            <>
              <Card>
                <SectionTitle icon="rocket-outline" title="Projects" subtitle="Selected work" />

                {DATA.projects.map((p, idx) => (
                  <View key={p.name} style={[styles.projectItem, idx !== 0 && { marginTop: 12 }]}>
                    <View style={styles.projectTop}>
                      <Text style={styles.projectName}>{p.name}</Text>
                      <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
                    </View>

                    <Text style={styles.projectDesc}>{p.desc}</Text>

                    <View style={styles.projectTags}>
                      {p.tags.map((tag) => (
                        <View key={tag} style={styles.tagPill}>
                          <Text style={styles.tagPillText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </Card>

              <Card>
                <SectionTitle icon="sparkles-outline" title="Want a live demo?" subtitle="Connect & I’ll share builds" />
                <View style={styles.ctaRow}>
                  <PrimaryButton icon="logo-github" label="GitHub" onPress={() => openLink(DATA.contact.github)} />
                  <GhostButton icon="logo-linkedin" label="LinkedIn" onPress={() => openLink(DATA.contact.linkedin)} />
                </View>
              </Card>
            </>
          )}

          {/* Contact */}
          {activeTab === "Contact" && (
            <>
              <Card>
                <SectionTitle icon="chatbubble-ellipses-outline" title="Contact" subtitle="Let’s connect" />

                <TouchableOpacity style={styles.contactRow} onPress={openEmail} activeOpacity={0.85}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="mail-outline" size={18} color="#c7d2fe" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactLabel}>Email</Text>
                    <Text style={styles.contactValue}>{DATA.contact.email}</Text>
                  </View>
                  <Ionicons name="open-outline" size={18} color="#94a3b8" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.contactRow} onPress={openPhone} activeOpacity={0.85}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="call-outline" size={18} color="#c7d2fe" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactLabel}>Phone</Text>
                    <Text style={styles.contactValue}>{DATA.contact.phone}</Text>
                  </View>
                  <Ionicons name="open-outline" size={18} color="#94a3b8" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.contactRow} onPress={() => openLink(DATA.contact.github)} activeOpacity={0.85}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="logo-github" size={18} color="#c7d2fe" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactLabel}>GitHub</Text>
                    <Text style={styles.contactValue}>{DATA.contact.github.replace("https://", "")}</Text>
                  </View>
                  <Ionicons name="open-outline" size={18} color="#94a3b8" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.contactRow} onPress={() => openLink(DATA.contact.linkedin)} activeOpacity={0.85}>
                  <View style={styles.contactIcon}>
                    <Ionicons name="logo-linkedin" size={18} color="#c7d2fe" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contactLabel}>LinkedIn</Text>
                    <Text style={styles.contactValue}>{DATA.contact.linkedin.replace("https://", "")}</Text>
                  </View>
                  <Ionicons name="open-outline" size={18} color="#94a3b8" />
                </TouchableOpacity>
              </Card>

              <View style={styles.footer}>
                <Text style={styles.footerText}>© {new Date().getFullYear()} {DATA.name}</Text>
                <Text style={styles.footerSub}>Built with React Native</Text>
              </View>
            </>
          )}

          <View style={{ height: 22 }} />
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#070A16" },
  bg: { flex: 1 },

  scroll: { padding: 16, paddingBottom: 28 },

  blob: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 260,
    opacity: 0.22,
  },
  blob1: { top: -70, left: -80, backgroundColor: "#4f46e5" },
  blob2: { bottom: -90, right: -80, backgroundColor: "#22c55e" },

  hero: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.18)",
    overflow: "hidden",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "rgba(199,210,254,0.15)",
    borderWidth: 1,
    borderColor: "rgba(199,210,254,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    marginRight: 14, // ✅ replaces gap
  },
  avatarText: { color: "#e5e7eb", fontSize: 18, fontWeight: "800", letterSpacing: 0.5 },
  name: { color: "#e5e7eb", fontSize: 18, fontWeight: "800" },
  role: { color: "#c7d2fe", fontSize: 13, marginTop: 2, fontWeight: "700" },
  tagline: { color: "#94a3b8", fontSize: 12, marginTop: 4, lineHeight: 16 },

  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  metaItem: { flexDirection: "row", alignItems: "center" },
  metaText: { color: "#a5b4fc", fontSize: 12, fontWeight: "700", marginLeft: 6 },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 4,
    backgroundColor: "rgba(148,163,184,0.6)",
    marginHorizontal: 10,
  },

  heroBtns: { flexDirection: "row", marginTop: 12, flexWrap: "wrap" },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#c7d2fe",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginRight: 10,
    marginBottom: 10,
  },
  primaryBtnText: { color: "#071226", fontSize: 12.5, fontWeight: "900", marginLeft: 8 },

  ghostBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(199,210,254,0.22)",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  ghostBtnText: { color: "#c7d2fe", fontSize: 12.5, fontWeight: "800", marginLeft: 8 },

  tabs: { flexDirection: "row", marginTop: 14, marginBottom: 10 },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.16)",
    alignItems: "center",
    marginRight: 10,
  },
  tabActive: { backgroundColor: "rgba(199,210,254,0.14)", borderColor: "rgba(199,210,254,0.30)" },
  tabText: { color: "#94a3b8", fontWeight: "800", fontSize: 12.5 },
  tabTextActive: { color: "#e5e7eb" },

  card: {
    marginTop: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.16)",
    overflow: "hidden",
  },
  cardGlow: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 140,
    backgroundColor: "rgba(99,102,241,0.18)",
  },

  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  sectionIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "rgba(67, 194, 103, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(249, 254, 219, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  sectionTitle: { color: "#e5e7eb", fontWeight: "900", fontSize: 14.5 },
  sectionSubtitle: { color: "#94a3b8", fontSize: 12, marginTop: 2 },

  bodyText: { color: "#cbd5e1", fontSize: 12.5, lineHeight: 18 },

  chipsWrap: { flexDirection: "row", flexWrap: "wrap" },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(15,23,42,0.45)",
    borderWidth: 1,
    borderColor: "rgba(199,210,254,0.18)",
    marginRight: 10,
    marginBottom: 10,
  },
  chipText: { color: "#e5e7eb", fontSize: 12, fontWeight: "800", marginLeft: 6 },

  bulletRow: { flexDirection: "row", alignItems: "flex-start" },
  bulletIcon: {
    width: 22,
    height: 22,
    borderRadius: 8,
    backgroundColor: "#a5b4fc",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    marginRight: 10,
  },
  bulletTitle: { color: "#e5e7eb", fontSize: 13, fontWeight: "900" },
  bulletDesc: { color: "#94a3b8", fontSize: 12, marginTop: 2, lineHeight: 16 },

  projectItem: {
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(2,6,23,0.35)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.14)",
  },
  projectTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  projectName: { color: "#e5e7eb", fontWeight: "900", fontSize: 13.5, flex: 1, paddingRight: 10 },
  projectDesc: { color: "#94a3b8", fontSize: 12, marginTop: 6, lineHeight: 16 },
  projectTags: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  tagPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(165,180,252,0.10)",
    borderWidth: 1,
    borderColor: "rgba(165,180,252,0.18)",
    marginRight: 8,
    marginBottom: 8,
  },
  tagPillText: { color: "#c7d2fe", fontSize: 11.5, fontWeight: "900" },

  ctaRow: { flexDirection: "row", flexWrap: "wrap" },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(2,6,23,0.35)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.14)",
    marginTop: 10,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "rgba(199,210,254,0.10)",
    borderWidth: 1,
    borderColor: "rgba(199,210,254,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  contactLabel: { color: "#e5e7eb", fontWeight: "900", fontSize: 12.5 },
  contactValue: { color: "#94a3b8", fontSize: 12, marginTop: 2 },

  footer: { alignItems: "center", marginTop: 18, opacity: 0.9 },
  footerText: { color: "#94a3b8", fontSize: 12, fontWeight: "800" },
  footerSub: { color: "#64748b", fontSize: 11, marginTop: 4, fontWeight: "700" },
});
