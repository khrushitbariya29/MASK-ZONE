# Content Audit & Team Review Items: CONTENT_TODO.md

This document tracks all **[BLANK IN DOC]** placeholder items and **Section 2 editorial corrections** that the student capstone team and supervisor should review and finalize before submission.

---

## Part A: [BLANK IN DOC] Items (To Be Completed by Team)

The website renders these sections as structured, dashed editable blocks so evaluators can inspect their structure. The team should supply final copy for each:

| # | Item Label | Section in Site | Description / Guidance |
|---|---|---|---|
| 1 | **Problem Statement Sentence** | Problem (`#problem`) | A single clear problem statement sentence (e.g. *"How might we enable automated, real-time face mask verification on campus entrances without invading privacy or slowing pedestrian traffic?"*). |
| 2 | **Local Campus Issues List** | Problem (`#problem`) | List campus-specific challenges at Galaxy English Medium School, Fudam, Diu (e.g. morning entry rush, coastal humidity, mask variety). |
| 3 | **Observed User Behaviour** | Users (`#users`) | Specific habits noticed during gate monitoring (e.g. pulling masks down to speak, forgetting masks in school bags). |
| 4 | **Current Steps and Difficulties** | Users (`#users`) | Step-by-step breakdown of the existing manual verification protocol and fatigue experienced by security staff. |
| 5 | **User Interview Q&A Records** | Users (`#users`) | Transcripts or summaries of interviews conducted with students, teachers, and security guards. |
| 6 | **Priority Grid Scores (Why Not The Others?)** | Solution (`#solution`) | Numeric matrix scoring the 5 brainstormed ideas on Feasibility, Impact, and Cost to document why the Mask Detection Model won. |
| 7 | **New User Steps with the AI** | Solution (`#solution`) | The proposed contactless entry flow for students approaching the AI-monitored entrance gate. |
| 8 | **Which AI Tool was Used** | Data & Ethics (`#data`) | The specific machine learning environment used to train the vision model (e.g., Google Teachable Machine, Python TensorFlow/Keras). |
| 9 | **Model Outputs and Follow-Up Actions** | Data & Ethics (`#data`) | Automated events triggered upon classification (e.g., green entry advisory, buzzer notification, gate hold). |
| 10 | **Names of Test Users** | Testing (`#testing`) | Anonymized or designated participant cohorts who evaluated the prototype during the 11-11-26 to 16-11-26 testing phase. |
| 11 | **Observations During Testing** | Testing (`#testing`) | Edge cases noticed during live trials (e.g. angle sensitivity, glasses fogging, patterned fabric masks). |
| 12 | **Refinements and Future Improvements** | Testing (`#testing`) | Iterations planned (e.g. CCTV IP-stream integration, audio advisories, kiosk mounting). |
| 13 | **Team Collaboration Account** | Team (`#team`) | Narrative describing how the team divided responsibilities and managed code/data handoffs. |
| 14 | **Each Member's Reflection** | Team (`#team`) | Individual 2-3 sentence learning reflections from each of the 5 team members. |
| 15 | **Video URL and Password** | Timeline (`#timeline`) | Final streaming link and password for the video pitch submitted on the IBM platform. |
| 16 | **Communications Plan** | Timeline (`#timeline`) | Roadmap for sharing findings with the student body, school administration, and external review panels. |

---

## Part B: Section 2 Editorial Adjustments (Confirmed & Audited)

The site implements the following strict corrections based on the logbook double-check rules:

1. **"Available 26/7" corrected to "Available 24/7":**
   - Corrected in `src/content/projectData.ts` and hero chips.
2. **"TRESSED" feeling corrected to "Stressed":**
   - Corrected in the Empathy quadrant feelings chips.
3. **"paying to many people" corrected to "paying too many people":**
   - Corrected in empathy quotes and problem comparison.
4. **Meeting Minutes Names ("Omkesh", "Pratik", "Samarth", "Jainik"):**
   - These individuals are not on the 5-person certificate team. Their names have been withheld from public display and tasks are marked as *"Assigned to team member (name to confirm)"*. Team should clarify whether these were contributors or former members.
5. **Meetings numbered 2 and 3:**
   - Displayed strictly as Meeting 2 (22-09-26) and Meeting 3 (26-09-26). Meeting 1 has not been invented.
6. **Student Full Certificate Names:**
   - The full names from the CBSE completion certificate are used consistently everywhere:
     - *Bariya Khrushit Rajesh*
     - *Jaimik Vimal Bamaniya*
     - *Prince Rahul Solanki*
     - *Solanki Rutvik Anilkumar*
     - *Manthan Nitinkumar Siddhpura*
7. **School Title:**
   - Uniformly standardized to *"Galaxy English Medium School, Fudam, Diu"*.
8. **Timeline Dates:**
   - Displayed as *"Planned"* dates.
9. **Teacher Email Privacy Guard:**
   - Stored in `src/config.ts` with `SHOW_TEACHER_EMAIL: false`. Not rendered publicly by default. Student photos and phone numbers are strictly excluded.
10. **Vector Logo:**
    - Custom vector SVG shield + face + mask logo rendered in hero and header; raster image retained only for small-scale favicon dimensions.
