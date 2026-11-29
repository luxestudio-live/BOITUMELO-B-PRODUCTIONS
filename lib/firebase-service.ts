import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { ProjectItem, sampleProjects } from "@/data/projects";
import { Testimonial, sampleTestimonials } from "@/data/testimonials";
import { MockEnquiry, initialMockEnquiries } from "@/data/admin-mock";
import { siteConfig } from "@/data/site-config";

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  description: string;
  timeline: string;
  budget: string;
  preferredContact: string;
}

export interface BookingWizardData {
  discipline: string;
  description: string;
  creativeGoals: string;
  audience: string;
  referenceLinks?: string;
  timeline: string;
  location: string;
  budget: string;
  specialRequirements?: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  consultationType: "video" | "email" | "whatsapp";
  selectedDate: string;
  selectedTimeSlot: string;
}

// ----------------------------------------------------
// ENQUIRIES & CONTACT SUBMISSIONS
// ----------------------------------------------------

export async function submitContactEnquiry(data: ContactFormData): Promise<string> {
  const docRef = await addDoc(collection(db, "enquiries"), {
    type: "contact",
    name: data.name.trim(),
    email: data.email.trim(),
    company: (data.company || "").trim(),
    phone: (data.phone || "").trim(),
    service: data.service,
    description: data.description.trim(),
    message: data.description.trim(),
    timeline: data.timeline,
    budget: data.budget,
    preferredContact: data.preferredContact,
    status: "New",
    date: new Date().toLocaleDateString("en-AU", { day: "2-digit", month: "short", year: "numeric" }),
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function submitBookingBrief(data: BookingWizardData): Promise<string> {
  const docRef = await addDoc(collection(db, "enquiries"), {
    type: "booking-brief",
    name: data.name.trim(),
    email: data.email.trim(),
    company: (data.company || "").trim(),
    phone: (data.phone || "").trim(),
    service: data.discipline,
    discipline: data.discipline,
    description: data.description.trim(),
    message: `${data.description.trim()}\n\nCreative Goals: ${data.creativeGoals.trim()}\nAudience: ${data.audience.trim()}\nRequested Consultation: ${data.selectedDate} at ${data.selectedTimeSlot} (${data.consultationType})`,
    timeline: data.timeline,
    location: data.location.trim(),
    budget: data.budget,
    status: "New",
    briefDetails: {
      creativeGoals: data.creativeGoals.trim(),
      audience: data.audience.trim(),
      referenceLinks: (data.referenceLinks || "").trim(),
      specialRequirements: (data.specialRequirements || "").trim(),
      consultationType: data.consultationType,
      selectedDate: data.selectedDate,
      selectedTimeSlot: data.selectedTimeSlot,
    },
    date: new Date().toLocaleDateString("en-AU", { day: "2-digit", month: "short", year: "numeric" }),
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export function subscribeEnquiries(
  onUpdate: (enquiries: MockEnquiry[]) => void,
  onError?: (error: Error) => void
) {
  try {
    const q = query(collection(db, "enquiries"), orderBy("createdAt", "desc"));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: MockEnquiry[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            name: d.name || "Anonymous",
            email: d.email || "",
            company: d.company || "",
            phone: d.phone || "",
            service: d.service || d.discipline || "General Production",
            budget: d.budget || "TBD",
            timeline: d.timeline || "TBD",
            date: d.date || "Recent",
            status: d.status || "New",
            message: d.message || d.description || "",
            type: d.type || (d.briefDetails ? "booking-brief" : "contact"),
            location: d.location || "",
            preferredContact: d.preferredContact || "",
            briefDetails: d.briefDetails || null,
          };
        });
        onUpdate(items);
      },
      (error) => {
        console.error("Firestore enquiries subscription error:", error);
        if (onError) {
          onError(error);
        } else {
          onUpdate([]);
        }
      }
    );
  } catch (err: any) {
    if (onError) onError(err);
    return () => {};
  }
}

export async function updateEnquiryStatus(
  enquiryId: string,
  newStatus: MockEnquiry["status"]
): Promise<void> {
  try {
    const ref = doc(db, "enquiries", enquiryId);
    await updateDoc(ref, { status: newStatus });
  } catch (e) {
    console.warn("Could not update enquiry status in Firestore:", e);
  }
}

export async function deleteEnquiry(enquiryId: string): Promise<void> {
  try {
    const ref = doc(db, "enquiries", enquiryId);
    await deleteDoc(ref);
  } catch (e) {
    console.warn("Could not delete enquiry in Firestore:", e);
  }
}

// ----------------------------------------------------
// PROJECTS CATALOG MANAGEMENT
// ----------------------------------------------------

export function subscribeProjects(onUpdate: (projects: ProjectItem[]) => void) {
  try {
    const colRef = collection(db, "projects");
    return onSnapshot(
      colRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({
            ...(d.data() as ProjectItem),
            id: d.id,
          }));
          onUpdate(items);
        } else {
          onUpdate(sampleProjects);
        }
      },
      () => {
        onUpdate(sampleProjects);
      }
    );
  } catch {
    onUpdate(sampleProjects);
    return () => {};
  }
}

export async function saveProjectToFirestore(project: ProjectItem): Promise<void> {
  try {
    const projectRef = doc(db, "projects", project.id);
    await setDoc(projectRef, {
      ...project,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.warn("Could not save project to Firestore:", error);
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  try {
    // 1. Check direct doc ID match first
    const directDoc = await getDoc(doc(db, "projects", slug));
    if (directDoc.exists()) {
      return { ...(directDoc.data() as ProjectItem), id: directDoc.id };
    }

    // 2. Query by slug property
    const q = query(collection(db, "projects"), where("slug", "==", slug));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const first = snap.docs[0];
      return { ...(first.data() as ProjectItem), id: first.id };
    }
    return null;
  } catch (error) {
    console.warn("Could not retrieve project by slug from Firestore:", error);
    return null;
  }
}

export async function deleteProjectFromFirestore(projectId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "projects", projectId));
  } catch (error) {
    console.warn("Could not delete project from Firestore:", error);
  }
}

// ----------------------------------------------------
// TESTIMONIALS MANAGEMENT
// ----------------------------------------------------

export function subscribeTestimonials(onUpdate: (testimonials: Testimonial[]) => void) {
  try {
    const colRef = collection(db, "testimonials");
    return onSnapshot(
      colRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({
            ...(d.data() as Testimonial),
            id: d.id,
          }));
          onUpdate(items);
        } else {
          onUpdate(sampleTestimonials);
        }
      },
      () => {
        onUpdate(sampleTestimonials);
      }
    );
  } catch {
    onUpdate(sampleTestimonials);
    return () => {};
  }
}

export async function saveTestimonialToFirestore(testimonial: Testimonial): Promise<void> {
  try {
    const ref = doc(db, "testimonials", testimonial.id);
    await setDoc(ref, {
      ...testimonial,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.warn("Could not save testimonial to Firestore:", error);
  }
}

export async function deleteTestimonialFromFirestore(testimonialId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "testimonials", testimonialId));
  } catch (error) {
    console.warn("Could not delete testimonial from Firestore:", error);
  }
}

// ----------------------------------------------------
// SITE SETTINGS MANAGEMENT
// ----------------------------------------------------

export function subscribeSettings(onUpdate: (settings: any) => void) {
  try {
    const ref = doc(db, "settings", "site");
    return onSnapshot(
      ref,
      (snapshot) => {
        if (snapshot.exists()) {
          onUpdate(snapshot.data());
        }
      },
      (error) => {
        console.warn("Settings listener warning:", error);
      }
    );
  } catch {
    return () => {};
  }
}

export async function saveSettingsToFirestore(settings: any): Promise<void> {
  try {
    const ref = doc(db, "settings", "site");
    await setDoc(ref, {
      ...settings,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (error) {
    console.warn("Could not save settings to Firestore:", error);
  }
}

// ----------------------------------------------------
// SAFE ONE-CLICK SEED ALL DEFAULTS TO FIRESTORE
// Checks existence before write to never overwrite customized production records.
// ----------------------------------------------------

export async function seedFirestoreWithDefaults(
  options: { overwrite?: boolean } = {}
): Promise<{ success: boolean; createdCount: number; skippedCount: number; error?: string }> {
  try {
    let createdCount = 0;
    let skippedCount = 0;

    // 1. Projects (preserve custom administrator changes)
    for (const p of sampleProjects) {
      const pRef = doc(db, "projects", p.id);
      const existing = await getDoc(pRef);
      if (!existing.exists() || options.overwrite) {
        await setDoc(pRef, {
          ...p,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }, { merge: true });
        createdCount++;
      } else {
        skippedCount++;
      }
    }

    // 2. Testimonials (preserve custom administrator additions)
    for (const t of sampleTestimonials) {
      const tRef = doc(db, "testimonials", t.id);
      const existing = await getDoc(tRef);
      if (!existing.exists() || options.overwrite) {
        await setDoc(tRef, {
          ...t,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }, { merge: true });
        createdCount++;
      } else {
        skippedCount++;
      }
    }

    // 3. Settings (preserve custom live contact and social handles)
    const settingsRef = doc(db, "settings", "site");
    const existingSettings = await getDoc(settingsRef);
    if (!existingSettings.exists() || options.overwrite) {
      await setDoc(settingsRef, {
        studioName: siteConfig.name,
        tagline: siteConfig.tagline,
        supportingCopy: siteConfig.supportingCopy,
        email: siteConfig.email,
        phone: siteConfig.phone,
        whatsapp: siteConfig.whatsappDisplay,
        instagram: siteConfig.instagram,
        tiktok: siteConfig.tiktok,
        facebook: siteConfig.facebook,
        vimeo: siteConfig.vimeo,
        brandGold: "#B08D57",
        brandTeal: "#0B1320",
        seoDescription: "Videographer in Northern Adelaide, South Australia. Professional filming and editing for business, real estate, parties and events.",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }, { merge: true });
      createdCount++;
    } else {
      skippedCount++;
    }

    return { success: true, createdCount, skippedCount };
  } catch (err: any) {
    return { success: false, createdCount: 0, skippedCount: 0, error: err.message || "Permissions denied" };
  }
}
