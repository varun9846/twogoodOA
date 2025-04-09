--
-- PostgreSQL database dump
--

-- Dumped from database version 13.16
-- Dumped by pg_dump version 13.16

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: AuthenticationTypes; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."AuthenticationTypes" AS ENUM (
    'credentials',
    'email',
    'twoFactor'
);


ALTER TYPE public."AuthenticationTypes" OWNER TO postgres;

--
-- Name: Role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."Role" AS ENUM (
    'user',
    'admin'
);


ALTER TYPE public."Role" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Passport; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Passport" (
    id text NOT NULL,
    passport_number text NOT NULL,
    nationality text,
    english_name text,
    sex text,
    date_of_birth timestamp(3) without time zone,
    date_of_expiry timestamp(3) without time zone,
    issuing_country text,
    english_surname text,
    english_first_name text,
    "MRZ1" text,
    nationality_code text,
    wifi_code text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Passport" OWNER TO postgres;

--
-- Name: Plan; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Plan" (
    id text NOT NULL,
    "planId" text NOT NULL,
    "planName" text DEFAULT ''::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text DEFAULT ''::text NOT NULL,
    "userId" text
);


ALTER TABLE public."Plan" OWNER TO postgres;

--
-- Name: Session; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Session" (
    id text NOT NULL,
    "siteToken" text NOT NULL,
    "sessionId" text NOT NULL,
    "localId" text,
    source text,
    "nasIpAddress" text,
    vlan text,
    duration integer,
    download text,
    upload text,
    "macAddress" text,
    "ipAddress" text,
    "userAgent" text,
    device text,
    browser text,
    os text,
    "terminateCause" text,
    "sessionUpdatedDatetime" timestamp(3) without time zone NOT NULL,
    "sessionStartDatetime" timestamp(3) without time zone NOT NULL,
    "sessionStartDatetimeLocal" timestamp(3) without time zone NOT NULL,
    "sessionStopDatetime" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Session" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    name text NOT NULL,
    email text NOT NULL,
    "emailVerified" timestamp(3) without time zone,
    image text,
    "authenticationType" public."AuthenticationTypes" DEFAULT 'credentials'::public."AuthenticationTypes" NOT NULL,
    password text,
    role public."Role" DEFAULT 'user'::public."Role" NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    organization text DEFAULT ''::text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: Vlan; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Vlan" (
    id text NOT NULL,
    vlan text NOT NULL,
    "vlanName" text DEFAULT ''::text NOT NULL,
    "ownerName" text DEFAULT ''::text NOT NULL,
    "GPSCoordinates" text DEFAULT ''::text NOT NULL,
    city text DEFAULT ''::text NOT NULL,
    "locationType" text DEFAULT ''::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    description text DEFAULT ''::text NOT NULL,
    "userId" text
);


ALTER TABLE public."Vlan" OWNER TO postgres;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Data for Name: Passport; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Passport" (id, passport_number, nationality, english_name, sex, date_of_birth, date_of_expiry, issuing_country, english_surname, english_first_name, "MRZ1", nationality_code, wifi_code, "createdAt") FROM stdin;
\.


--
-- Data for Name: Plan; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Plan" (id, "planId", "planName", "createdAt", "updatedAt", description, "userId") FROM stdin;
clzqvm1gg00cnejupq2q1ed99	8	Omantel	2024-08-12 10:54:04.768	2024-11-28 11:50:59.016	{"plan_id":"8","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Omantel","plan_type":"normal","plan_display_name":"Omantel"}	\N
clzqvm1gh00coejupa612mjew	9	KhoulaHospital	2024-08-12 10:54:04.769	2024-11-28 11:50:59.019	{"plan_id":"9","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"420","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"off","fair_use":"off","plan_name":"KhoulaHospital","plan_type":"normal","plan_display_name":"KhoulaHospital"}	\N
clzqvm1gj00cqejupq7yaynv6	11	MOHstaff	2024-08-12 10:54:04.771	2024-11-28 11:50:59.023	{"plan_id":"11","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"480","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"50","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOHstaff","plan_type":"normal","plan_display_name":"MOHstaff"}	\N
clzqvm1gk00crejupdfilu4vj	12	No-Auth	2024-08-12 10:54:04.772	2024-11-28 11:50:59.025	{"plan_id":"12","price":"0.00","accounting":"autologin","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"kbps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"kbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"No-Auth","plan_type":"auto_login","plan_display_name":"No-Auth"}	\N
clzqvm1gl00csejup0kdn9b43	13	testplan	2024-08-12 10:54:04.773	2024-11-28 11:50:59.027	{"plan_id":"13","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"testplan","plan_type":"normal","plan_display_name":"testplan"}	\N
clzqvm1gn00ctejupn24dbh8y	14	BankNizwa	2024-08-12 10:54:04.774	2024-11-28 11:50:59.028	{"plan_id":"14","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BankNizwa","plan_type":"normal","plan_display_name":"BankNizwa"}	\N
clzqvm1go00cuejuph8t2ls8z	15	PDOMAFCamp	2024-08-12 10:54:04.776	2024-11-28 11:50:59.03	{"plan_id":"15","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"600","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PDOMAFCamp","plan_type":"normal","plan_display_name":"PDOMAFCamp"}	\N
clzqvm1gp00cvejupfzbsadkp	16	MOH	2024-08-12 10:54:04.777	2024-11-28 11:50:59.031	{"plan_id":"16","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"180","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOH","plan_type":"normal","plan_display_name":"MOH"}	\N
clzqvm1gr00cwejup29f0li37	17	SQCCC	2024-08-12 10:54:04.778	2024-11-28 11:50:59.032	{"plan_id":"17","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"300","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SQCCC","plan_type":"normal","plan_display_name":"SQCCC"}	\N
clzqvm1gs00cxejup25dtzj6x	18	RoyalHospital	2024-08-12 10:54:04.779	2024-11-28 11:50:59.034	{"plan_id":"18","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"RoyalHospital","plan_type":"normal","plan_display_name":"RoyalHospital"}	\N
clzqvm1gt00cyejup9n4h1pso	19	MOM	2024-08-12 10:54:04.78	2024-11-28 11:50:59.035	{"plan_id":"19","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"360","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOM","plan_type":"normal","plan_display_name":"MOM"}	\N
clzqvm1gu00czejupecm3o3cw	20	OCEC	2024-08-12 10:54:04.781	2024-11-28 11:50:59.036	{"plan_id":"20","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"OCEC","plan_type":"normal","plan_display_name":"OCEC"}	\N
clzqvm1gv00d0ejuppjez59ch	21	Salalah	2024-08-12 10:54:04.783	2024-11-28 11:50:59.038	{"plan_id":"21","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"180","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Salalah","plan_type":"normal","plan_display_name":"Salalah"}	\N
clzqvm1gf00cmejupxhwl9rh0	6	Form (Temp)	2024-08-12 10:54:04.766	2024-11-28 11:50:59.014	{"plan_id":"6","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"bps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"bps","public_ip":"off","relogin":"off","fair_use":"off","plan_name":"Form (Temp)","plan_type":"normal","plan_display_name":"Form (Temp)"}	\N
clzqvm1gy00d3ejupcwk90fxy	24	BarAlJissa	2024-08-12 10:54:04.786	2024-11-28 11:50:59.041	{"plan_id":"24","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BarAlJissa","plan_type":"normal","plan_display_name":"BarAlJissa"}	\N
clzqvm1gz00d4ejuptlq39vr6	25	Jumeirah	2024-08-12 10:54:04.787	2024-11-28 11:50:59.043	{"plan_id":"25","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"1440","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Jumeirah","plan_type":"normal","plan_display_name":"Jumeirah"}	\N
clzqvm1h000d5ejupl9qgu1mo	26	MuscatAirport	2024-08-12 10:54:04.788	2024-11-28 11:50:59.044	{"plan_id":"26","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"50","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"50","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MuscatAirport","plan_type":"normal","plan_display_name":"MuscatAirport"}	\N
clzqvm1h100d6ejupewe4n594	27	GrandHyatt	2024-08-12 10:54:04.789	2024-11-28 11:50:59.046	{"plan_id":"27","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"GrandHyatt","plan_type":"normal","plan_display_name":"GrandHyatt"}	\N
clzqvm1h200d7ejupbsynu179	28	Nissan	2024-08-12 10:54:04.79	2024-11-28 11:50:59.048	{"plan_id":"28","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Nissan","plan_type":"normal","plan_display_name":"Nissan"}	\N
clzqvm1h300d8ejup5w8ha1jf	29	CrownPlaza	2024-08-12 10:54:04.791	2024-11-28 11:50:59.049	{"plan_id":"29","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"1440","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CrownPlaza","plan_type":"normal","plan_display_name":"CrownPlaza"}	\N
clzqvm1h400d9ejuptcw55sle	30	BankSohar	2024-08-12 10:54:04.792	2024-11-28 11:50:59.051	{"plan_id":"30","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"480","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BankSohar","plan_type":"normal","plan_display_name":"BankSohar"}	\N
clzqvm1h500daejupj4nk1ene	31	MOHE	2024-08-12 10:54:04.793	2024-11-28 11:50:59.052	{"plan_id":"31","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"180","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOHE","plan_type":"normal","plan_display_name":"MOHE"}	\N
clzqvm1h600dbejupfhtojsbu	32	NizwaFort	2024-08-12 10:54:04.794	2024-11-28 11:50:59.054	{"plan_id":"32","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"NizwaFort","plan_type":"normal","plan_display_name":"NizwaFort"}	\N
clzqvm1h700dcejupxpu4g5cq	52	DaleelPetroleum	2024-08-12 10:54:04.795	2024-11-28 11:50:59.055	{"plan_id":"52","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"20","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"DaleelPetroleum","plan_type":"normal","plan_display_name":"DaleelPetroleum"}	\N
clzqvm1h800ddejupw14t15eu	34	SalalahPort	2024-08-12 10:54:04.796	2024-11-28 11:50:59.057	{"plan_id":"34","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"600","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SalalahPort","plan_type":"normal","plan_display_name":"SalalahPort"}	\N
clzqvm1h900deejup7m6lf9dp	35	Ford	2024-08-12 10:54:04.797	2024-11-28 11:50:59.059	{"plan_id":"35","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"30","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Ford","plan_type":"normal","plan_display_name":"Ford"}	\N
clzqvm1ha00dfejupkpkpv9v6	36	Mercedes	2024-08-12 10:54:04.798	2024-11-28 11:50:59.06	{"plan_id":"36","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Mercedes","plan_type":"normal","plan_display_name":"Mercedes"}	\N
clzqvm1gx00d2ejupy8hajbks	23	SaihRawl	2024-08-12 10:54:04.785	2024-11-28 11:50:59.04	{"plan_id":"23","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"20160","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SaihRawl","plan_type":"normal","plan_display_name":"SaihRawl"}	\N
clzqvm1hd00diejuphkadxxaw	39	Oasis	2024-08-12 10:54:04.801	2024-11-28 11:50:59.065	{"plan_id":"39","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Oasis","plan_type":"normal","plan_display_name":"Oasis"}	\N
clzqvm1hf00djejupikof9k9q	40	BankMuscat	2024-08-12 10:54:04.802	2024-11-28 11:50:59.067	{"plan_id":"40","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BankMuscat","plan_type":"normal","plan_display_name":"BankMuscat"}	\N
clzqvm1hg00dkejupfak2f6tg	41	Toyota	2024-08-12 10:54:04.803	2024-11-28 11:50:59.068	{"plan_id":"41","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Toyota","plan_type":"normal","plan_display_name":"Toyota"}	\N
clzqvm1hh00dlejupxmftg79m	42	AhliBank	2024-08-12 10:54:04.804	2024-11-28 11:50:59.069	{"plan_id":"42","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"off","fair_use":"off","plan_name":"AhliBank","plan_type":"normal","plan_display_name":"AhliBank"}	\N
clzqvm1hi00dmejup7jske6zo	43	BurjeelHospital	2024-08-12 10:54:04.805	2024-11-28 11:50:59.07	{"plan_id":"43","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BurjeelHospital","plan_type":"normal","plan_display_name":"BurjeelHospital"}	\N
clzqvm1hj00dnejup52thneel	44	MOHstaff_3Months	2024-08-12 10:54:04.806	2024-11-28 11:50:59.072	{"plan_id":"44","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"129600","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOHstaff_3Months","plan_type":"normal","plan_display_name":"MOHstaff_3Months"}	\N
clzqvm1hk00doejupgqr8ox8w	45	Mwasalat	2024-08-12 10:54:04.807	2024-11-28 11:50:59.073	{"plan_id":"45","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Mwasalat","plan_type":"normal","plan_display_name":"Mwasalat"}	\N
clzqvm1hl00dpejup9y9qadu5	46	CityCentreSeeb	2024-08-12 10:54:04.808	2024-11-28 11:50:59.074	{"plan_id":"46","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CityCentreSeeb","plan_type":"normal","plan_display_name":"CityCentreSeeb"}	\N
clzqvm1hm00dqejupxu3ytkyl	47	CityCentreSohar	2024-08-12 10:54:04.809	2024-11-28 11:50:59.075	{"plan_id":"47","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"720","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CityCentreSohar","plan_type":"normal","plan_display_name":"CityCentreSohar"}	\N
clzqvm1hn00drejupnj89g3k4	48	AvenueMall	2024-08-12 10:54:04.81	2024-11-28 11:50:59.076	{"plan_id":"48","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AvenueMall","plan_type":"normal","plan_display_name":"AvenueMall"}	\N
clzqvm1ho00dsejupep3lnrfb	49	BankDhofar	2024-08-12 10:54:04.811	2024-11-28 11:50:59.077	{"plan_id":"49","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BankDhofar","plan_type":"normal","plan_display_name":"BankDhofar"}	\N
clzqvm1hp00dtejupnpmb4be3	50	Panorama	2024-08-12 10:54:04.813	2024-11-28 11:50:59.078	{"plan_id":"50","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Panorama","plan_type":"normal","plan_display_name":"Panorama"}	\N
clzqvm1hq00duejupjbw1u8k6	51	KaldiCoffee	2024-08-12 10:54:04.814	2024-11-28 11:50:59.079	{"plan_id":"51","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"KaldiCoffee","plan_type":"normal","plan_display_name":"KaldiCoffee"}	\N
clzqvm1hc00dhejupw1o195rn	38	QurumCityCentre	2024-08-12 10:54:04.8	2024-11-28 11:50:59.063	{"plan_id":"38","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"QurumCityCentre","plan_type":"normal","plan_display_name":"QurumCityCentre"}	\N
clzqvm1ht00dxejupipvwgkmo	56	LuLu	2024-08-12 10:54:04.817	2024-11-28 11:50:59.083	{"plan_id":"56","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"LuLu","plan_type":"normal","plan_display_name":"LuLu"}	\N
clzqvm1hu00dyejupslsnbwjk	57	NujumMall	2024-08-12 10:54:04.818	2024-11-28 11:50:59.084	{"plan_id":"57","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"NujumMall","plan_type":"normal","plan_display_name":"NujumMall"}	\N
clzqvm1hv00dzejuppznlcr3d	58	MGM	2024-08-12 10:54:04.819	2024-11-28 11:50:59.085	{"plan_id":"58","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MGM","plan_type":"normal","plan_display_name":"MGM"}	\N
clzqvm1hy00e2ejupvhvozpgh	61	KIA	2024-08-12 10:54:04.822	2024-11-28 11:50:59.088	{"plan_id":"61","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"KIA","plan_type":"normal","plan_display_name":"KIA"}	\N
clzqvm1hz00e3ejupxvznpawi	62	OmanLNG	2024-08-12 10:54:04.823	2024-11-28 11:50:59.09	{"plan_id":"62","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"480","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"20","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"20","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"OmanLNG","plan_type":"normal","plan_display_name":"OmanLNG"}	\N
clzqvm1i000e4ejup9xbmvjww	63	OmantelHQ	2024-08-12 10:54:04.824	2024-11-28 11:50:59.091	{"plan_id":"63","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"300","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"OmantelHQ","plan_type":"normal","plan_display_name":"OmantelHQ"}	\N
clzqvm1i100e5ejupw0v49zcb	64	CrownPlazaDuqm	2024-08-12 10:54:04.825	2024-11-28 11:50:59.092	{"plan_id":"64","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CrownPlazaDuqm","plan_type":"normal","plan_display_name":"CrownPlazaDuqm"}	\N
clzqvm1i200e6ejupe031q5yv	65	BuffaloWings	2024-08-12 10:54:04.826	2024-11-28 11:50:59.093	{"plan_id":"65","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BuffaloWings","plan_type":"normal","plan_display_name":"BuffaloWings"}	\N
clzqvm1i300e7ejup6z2818do	66	LexusServices	2024-08-12 10:54:04.827	2024-11-28 11:50:59.094	{"plan_id":"66","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"LexusServices","plan_type":"normal","plan_display_name":"LexusServices"}	\N
clzqvm1i400e8ejup3afo3u1e	67	TBAServices	2024-08-12 10:54:04.828	2024-11-28 11:50:59.095	{"plan_id":"67","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"TBAServices","plan_type":"normal","plan_display_name":"TBAServices"}	\N
clzqvm1i500e9ejupawyivjup	68	CrownPlazaSalalah	2024-08-12 10:54:04.828	2024-11-28 11:50:59.096	{"plan_id":"68","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CrownPlazaSalalah","plan_type":"normal","plan_display_name":"CrownPlazaSalalah"}	\N
clzqvm1i600eaejupdjd51hz0	69	BurgerKing	2024-08-12 10:54:04.83	2024-11-28 11:50:59.097	{"plan_id":"69","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BurgerKing","plan_type":"normal","plan_display_name":"BurgerKing"}	\N
clzqvm1i700ebejupnyz6d0oo	70	BaitAlLuban	2024-08-12 10:54:04.831	2024-11-28 11:50:59.098	{"plan_id":"70","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"BaitAlLuban","plan_type":"normal","plan_display_name":"BaitAlLuban"}	\N
clzqvm1hs00dwejup1kkhvylg	55	Sablat-Matrah	2024-08-12 10:54:04.816	2024-11-28 11:50:59.082	{"plan_id":"55","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Sablat-Matrah","plan_type":"normal","plan_display_name":"Sablat-Matrah"}	\N
clzqvm1ia00eeejupc9aqsh5j	73	CrownPlazaSohar	2024-08-12 10:54:04.834	2024-11-28 11:50:59.101	{"plan_id":"73","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"480","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CrownPlazaSohar","plan_type":"normal","plan_display_name":"CrownPlazaSohar"}	\N
clzqvm1ib00efejupoyjc0fs3	74	CPMuscatOCEC	2024-08-12 10:54:04.834	2024-11-28 11:50:59.102	{"plan_id":"74","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"480","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CPMuscatOCEC","plan_type":"normal","plan_display_name":"CPMuscatOCEC"}	\N
clzqvm1ic00egejuptcxihajc	75	McDonalds	2024-08-12 10:54:04.835	2024-11-28 11:50:59.103	{"plan_id":"75","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"McDonalds","plan_type":"normal","plan_display_name":"McDonalds"}	\N
clzqvm1id00ehejup4iqucvdp	76	McDonaldUnlimited	2024-08-12 10:54:04.836	2024-11-28 11:50:59.105	{"plan_id":"76","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"McDonaldUnlimited","plan_type":"normal","plan_display_name":"McDonaldUnlimited"}	\N
clzqvm1ie00eiejupq8s8dcen	77	DuqmAirport	2024-08-12 10:54:04.837	2024-11-28 11:50:59.106	{"plan_id":"77","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"DuqmAirport","plan_type":"normal","plan_display_name":"DuqmAirport"}	\N
clzqvm1ig00ekejup8eqsvnbi	91	Saih_Rawl_Staff	2024-08-12 10:54:04.839	2024-11-28 11:50:59.108	{"plan_id":"91","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"1440","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Saih_Rawl_Staff","plan_type":"normal","plan_display_name":"Saih_Rawl_Staff"}	\N
clzqvm1ih00elejupf62miykp	88	PanoramaUnlimited	2024-08-12 10:54:04.84	2024-11-28 11:50:59.109	{"plan_id":"88","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PanoramaUnlimited","plan_type":"normal","plan_display_name":"PanoramaUnlimited"}	cm27p0dka00xt12m61szo08w4
clzqvm1ii00emejupktw5bb9a	86	MSE	2024-08-12 10:54:04.841	2024-11-28 11:50:59.11	{"plan_id":"86","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"14400","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"kbps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"kbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MSE","plan_type":"normal","plan_display_name":"MSE"}	\N
clzqvm1ij00enejupvmldh4y4	93	complimentary	2024-08-12 10:54:04.842	2024-11-28 11:50:59.111	{"plan_id":"93","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"4","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"4","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"complimentary","plan_type":"normal","plan_display_name":"complimentary"}	\N
clzqvm1ik00eoejupfa7ue5bt	92	PDO_Duqm	2024-08-12 10:54:04.843	2024-11-28 11:50:59.112	{"plan_id":"92","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PDO_Duqm","plan_type":"normal","plan_display_name":"PDO_Duqm"}	\N
clzqvm1il00epejup02kkz48q	94	PDO_CAMPS	2024-08-12 10:54:04.844	2024-11-28 11:50:59.113	{"plan_id":"94","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"21600","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PDO_CAMPS","plan_type":"normal","plan_display_name":"PDO_CAMPS"}	\N
clzqvm1in00erejupgvew64m4	96	Paids_1Hour_15	2024-08-12 10:54:04.847	2024-11-28 11:50:59.115	{"plan_id":"96","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"kbps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"kbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Paids_1Hour_15","plan_type":"normal","plan_display_name":"Paids_1Hour_15"}	\N
clzqvm1io00esejup5pezp2ud	97	Hackathon24Hr	2024-08-12 10:54:04.848	2024-11-28 11:50:59.116	{"plan_id":"97","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"1440","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"15","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"15","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Hackathon24Hr","plan_type":"normal","plan_display_name":"Hackathon24Hr"}	\N
clzqvm1i900edejup8ttv0bhp	72	Carrefour	2024-08-12 10:54:04.832	2024-11-28 11:50:59.1	{"plan_id":"72","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Carrefour","plan_type":"normal","plan_display_name":"Carrefour"}	\N
clzqvm1gw00d1ejup4v1r3uwd	22	Harweel	2024-08-12 10:54:04.784	2024-11-28 11:50:59.039	{"plan_id":"22","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"20160","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"4","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"4","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"Harweel","plan_type":"normal","plan_display_name":"Harweel"}	\N
clzqvm1hx00e1ejupdinlhjb1	60	AhliBankCorporate	2024-08-12 10:54:04.821	2024-11-28 11:50:59.087	{"plan_id":"60","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate","plan_type":"normal","plan_display_name":"AhliBankCorporate"}	clzs2gzq8000012m6ick7vxtw
clzqvm1if00ejejuptl5safst	78	AhliBankCorporate_3 Device	2024-08-12 10:54:04.838	2024-11-28 11:50:59.107	{"plan_id":"78","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate_3 Device","plan_type":"normal","plan_display_name":"AhliBankCorporate_3 Device"}	clzs2gzq8000012m6ick7vxtw
clzqvm1im00eqejuphym0w5nx	95	MOH_Unlimited	2024-08-12 10:54:04.845	2024-12-10 06:10:51.785	{"plan_id":"95","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"MOH_Unlimited","plan_type":"normal","plan_display_name":"MOH_Unlimited"}	cm4i2c1l50004119wdglyod5u
clzqvm1ip00etejupyukuu80b	98	AhliBankCorporate_2 Device	2024-08-12 10:54:04.849	2024-11-28 11:50:59.117	{"plan_id":"98","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate_2 Device","plan_type":"normal","plan_display_name":"AhliBankCorporate_2 Device"}	clzs2gzq8000012m6ick7vxtw
clzqvm1iq00euejup060ek75i	99	AhliBankCorporate_10 Device	2024-08-12 10:54:04.85	2024-11-28 11:50:59.118	{"plan_id":"99","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate_10 Device","plan_type":"normal","plan_display_name":"AhliBankCorporate_10 Device"}	clzs2gzq8000012m6ick7vxtw
clzqvm1ir00evejup9ynu8whn	100	AhliBankCorporate_1Week	2024-08-12 10:54:04.851	2024-11-28 11:50:59.119	{"plan_id":"100","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"10080","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate_1Week","plan_type":"normal","plan_display_name":"AhliBankCorporate_1Week"}	clzs2gzq8000012m6ick7vxtw
clzqvm1is00ewejup7p12vpeu	101	PDO_TAC4hr	2024-08-12 10:54:04.852	2024-11-28 11:50:59.12	{"plan_id":"101","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PDO_TAC4hr","plan_type":"normal","plan_display_name":"PDO_TAC4hr"}	\N
clzqvm1it00exejuplxdowbui	102	PDO_Saih_Rawl_Staff_Unlimited	2024-08-12 10:54:04.853	2024-11-28 11:50:59.122	{"plan_id":"102","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"PDO_Saih_Rawl_Staff_Unlimited","plan_type":"normal","plan_display_name":"PDO_Saih_Rawl_Staff_Unlimited"}	clzs3ly8000xr12m68d9n2no9
clzqvm1iu00eyejupsn999fob	103	CheryService	2024-08-12 10:54:04.854	2024-11-28 11:50:59.123	{"plan_id":"103","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CheryService","plan_type":"normal","plan_display_name":"CheryService"}	\N
clzqvm1gc00clejup12tthzho	4	Throttled	2024-08-12 10:54:04.718	2024-11-28 11:50:58.966	{"plan_id":"4","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"logout","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"bps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"bps","public_ip":"off","relogin":"off","fair_use":"off","plan_name":"Throttled","plan_type":"normal","plan_display_name":"Throttled"}	\N
clzqvm1gi00cpejupvh7ydd7k	10	KhoulaUnlimited	2024-08-12 10:54:04.77	2024-11-28 11:50:59.021	{"plan_id":"10","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"KhoulaUnlimited","plan_type":"normal","plan_display_name":"KhoulaUnlimited"}	cm0utz60f00xs12m6p99r6t2h
clzqvm1hw00e0ejupf0h4dz6b	59	AhliBankExecutive	2024-08-12 10:54:04.82	2024-11-28 11:50:59.086	{"plan_id":"59","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"20","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"2","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankExecutive","plan_type":"normal","plan_display_name":"AhliBankExecutive"}	clzs2gzq8000012m6ick7vxtw
clzqvm1hb00dgejupa9ay9ka9	37	SalalahAirport	2024-08-12 10:54:04.799	2024-11-28 11:50:59.062	{"plan_id":"37","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"50","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"50","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SalalahAirport","plan_type":"normal","plan_display_name":"SalalahAirport"}	\N
clzqvm1hr00dvejupzyaz4pwd	54	SheratonHotel	2024-08-12 10:54:04.815	2024-11-28 11:50:59.081	{"plan_id":"54","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SheratonHotel","plan_type":"normal","plan_display_name":"SheratonHotel"}	\N
clzqvm1i800ecejups0d2noot	71	CaribouCoffee	2024-08-12 10:54:04.831	2024-11-28 11:50:59.099	{"plan_id":"71","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"60","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"CaribouCoffee","plan_type":"normal","plan_display_name":"CaribouCoffee"}	\N
cm3vl22k3002egfezk1nsvion	104	AhliBankCorporate_6_Devices_1Year	2024-11-24 12:36:17.138	2024-11-28 11:50:59.124	{"plan_id":"104","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"525600","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate_6_Devices_1Year","plan_type":"normal","plan_display_name":"AhliBankCorporate_6_Devices_1Year"}	\N
cm3vl22k4002fgfezo03fbebh	105	AhliBankExecutive_2Devices_1Year	2024-11-24 12:36:17.14	2024-11-28 11:50:59.125	{"plan_id":"105","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankExecutive_2Devices_1Year","plan_type":"normal","plan_display_name":"AhliBankExecutive_2Devices_1Year"}	\N
cm3vl22k5002ggfez6018xud9	106	SalalahParks	2024-11-24 12:36:17.141	2024-11-28 11:50:59.127	{"plan_id":"106","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"240","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SalalahParks","plan_type":"normal","plan_display_name":"SalalahParks"}	\N
cm3vl22k7002hgfezjrix1qj7	107	AhliBankExecutive3D	2024-11-24 12:36:17.142	2024-11-28 11:50:59.128	{"plan_id":"107","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"kbps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"kbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankExecutive3D","plan_type":"normal","plan_display_name":"AhliBankExecutive3D"}	\N
cm3vl22k8002igfez40g1jldn	108	AhliBankCorporate3D	2024-11-24 12:36:17.143	2024-11-28 11:50:59.13	{"plan_id":"108","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"off","dl_bandwidth":"0","dl_bandwidth_unit":"kbps","up_limit":"off","up_bandwidth":"0","up_bandwidth_unit":"kbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AhliBankCorporate3D","plan_type":"normal","plan_display_name":"AhliBankCorporate3D"}	\N
cm3vl22k9002jgfez601wlcth	109	UnlimitedSharing5mb1Month	2024-11-24 12:36:17.145	2024-11-28 11:50:59.131	{"plan_id":"109","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"43200","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"UnlimitedSharing5mb1Month","plan_type":"normal","plan_display_name":"UnlimitedSharing5mb1Month"}	\N
cm3vl22ka002kgfezsu08eehg	110	AL_MOUJ	2024-11-24 12:36:17.146	2024-11-28 11:50:59.133	{"plan_id":"110","price":"0.00","accounting":"fixed_duration","duration_limit":"on","duration_mins":"120","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"5","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"5","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"AL_MOUJ","plan_type":"normal","plan_display_name":"AL_MOUJ"}	cm410madn0000mxmxdqftnn52
cm3vl22kc002lgfez1ngyjhfl	111	SahiRawalGuest70D1	2024-11-24 12:36:17.147	2024-11-28 11:50:59.134	{"plan_id":"111","price":"0.00","accounting":"unlimited","duration_limit":"off","duration_mins":"0","volume_limit":"off","volume_megabytes":"0","volume_action":"change","dl_limit":"on","dl_bandwidth":"10","dl_bandwidth_unit":"mbps","up_limit":"on","up_bandwidth":"10","up_bandwidth_unit":"mbps","public_ip":"off","relogin":"on","fair_use":"off","plan_name":"SahiRawalGuest70D1","plan_type":"normal","plan_display_name":"SahiRawalGuest70D1"}	\N
\.


--
-- Data for Name: Session; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Session" (id, "siteToken", "sessionId", "localId", source, "nasIpAddress", vlan, duration, download, upload, "macAddress", "ipAddress", "userAgent", device, browser, os, "terminateCause", "sessionUpdatedDatetime", "sessionStartDatetime", "sessionStartDatetimeLocal", "sessionStopDatetime") FROM stdin;
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, name, email, "emailVerified", image, "authenticationType", password, role, "isActive", organization, "createdAt", "updatedAt") FROM stdin;
clx3626qe0000u0l4rb2thxk1	Salman	salman@gmail.com	\N	\N	credentials	$2b$10$wrwbZbdQmoWrYABATfiJzeIWciCgzoajaKhMCNNT9ZYh5bw.7r8tm	admin	t	simpra	2024-08-12 10:48:41.311	2024-08-12 10:48:41.311
clzqvfseq0000ejupd5s8bqrf	Admin	admin@simpra.om	\N	\N	credentials	$2a$10$rAQ5TLqMF9g35wSlC5.uDO2pUzk4AXgivklXsJNp3oSGoLY0PEroS	admin	t	Simpra	2024-08-12 10:49:13.106	2024-08-12 10:49:13.106
clzs2gzq8000012m6ick7vxtw	Ahlibank	admin@ahlibank.om	\N	\N	credentials	$2a$10$eRNRyvStoWrvfGoDBb94XecaGM.Tk2JOrYZZrQvcDQWAyiSpgU8aW	user	t	Ahlibank	2024-08-13 06:53:52.736	2024-08-13 06:53:52.736
clzs3ly8000xr12m68d9n2no9	Admin Saih Rawal	admin@pdo.om	\N	\N	credentials	$2a$10$awA7RtQJxPghchOvQMEQPOHia3T7XMr.czqiW3ggr1MyOsCNME/ZK	user	t	PDO Saih Rawl Al-Mouj	2024-08-13 07:25:43.681	2024-08-13 07:25:43.681
cm0utz60f00xs12m6p99r6t2h	Khoula	admin@khoula.om	\N	\N	credentials	$2a$10$yqBunbYNTbh/Q2k5DmJ7seI90plCii5gfq16cORBiEyB7FCZBs2Zq	user	t	Khoula Hospital	2024-09-09 09:59:05.008	2024-09-09 09:59:05.008
cm27p0dka00xt12m61szo08w4	Admin	admin@panoramamall.om	\N	\N	credentials	$2a$10$KnARZUnbVgx97jFdxm0IYO4SJeQa/hg05B5SyEeTuGefeJ5Ix64ou	user	t	Panorama Mall	2024-10-13 14:40:45.995	2024-10-13 14:40:45.995
cm410madn0000mxmxdqftnn52	almoujadmin	it@almouj.com	\N	\N	credentials	$2a$10$ZKlRvz9u9p5/fWIK4WPNUunjUsljIq3kMbXGD098VU6ydXvkA1eA.	user	t	Al Mouj Muscat	2024-11-28 07:50:45.515	2024-11-28 07:50:45.515
cm4b7s2bk0001119wkb1we8yl	Al Rubaie	mohammed.alrubaiei@moh.gov.om	\N	\N	credentials	$2a$10$gmiSDXtRrZjNV3Cq2JWhIudJxu5QvfjiG4jGWk40ChBEUirZS3jIa	user	t	MOH	2024-12-05 11:08:54.08	2024-12-05 11:08:54.08
cm4b8cqoz0002119wg4drt1k9	Zamzam	zamzam.alamri@moh.gov.om	\N	\N	credentials	$2a$10$SGgtwqrHIrk9e0x369pFKe6ylKFNSombWbmzubXkJnrZ7Rg5mngRu	user	t	MOH	2024-12-05 11:24:58.787	2024-12-05 11:24:58.787
cm4b8evol0003119w03fxtgs4	Imad	imad.alamri@moh.gov.om	\N	\N	credentials	$2a$10$EvdljPtHPgwvrowydf6Dr.YNV2/WpHtSh3bm4uKIRCJ8cIv6fz536	user	t	MOH	2024-12-05 11:26:38.565	2024-12-05 11:26:38.565
cm4i2c1l50004119wdglyod5u	MOH	info@moh.om	\N	\N	credentials	$2a$10$Y56OHK07/NImGq.E3TAtae6S/e23U.z6fbikO9FNDouBO97wcnhxe	user	t	MOH	2024-12-10 06:10:51.785	2024-12-10 06:10:51.785
\.


--
-- Data for Name: Vlan; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Vlan" (id, vlan, "vlanName", "ownerName", "GPSCoordinates", city, "locationType", "createdAt", "updatedAt", description, "userId") FROM stdin;
clzqvj00d0004ejuphx1adryo	103	Park-3					2024-08-12 10:51:42.926	2024-08-13 07:11:25.597		\N
clzqvj012000tejup4lllv8c7	231	Bausher Stadium					2024-08-12 10:51:42.951	2024-08-13 07:11:25.621		\N
clzqvj00f0006ejupk357mtc4	621	Khoula Staff					2024-08-12 10:51:42.928	2024-09-09 09:59:05.008		cm0utz60f00xs12m6p99r6t2h
clzqvj00e0005ejuptoh76gzm	620	Khoula Hospital					2024-08-12 10:51:42.927	2024-08-13 07:11:25.598		\N
clzqvj00g0007ejupctphm5io	584	Ministry of Health					2024-08-12 10:51:42.929	2024-08-13 07:11:25.6		\N
clzqvj00h0008ejupa65j45di	585	Ministry of Health					2024-08-12 10:51:42.93	2024-08-13 07:11:25.601		\N
clzqvj00i0009ejupi96pjyaq	586	Ministry of Health					2024-08-12 10:51:42.931	2024-08-13 07:11:25.602		\N
clzqvj00j000aejupqkx9lcvo	587	Ministry of Health					2024-08-12 10:51:42.932	2024-08-13 07:11:25.603		\N
clzqvj00k000bejuppwkfbuyc	588	Ministry of Health					2024-08-12 10:51:42.933	2024-08-13 07:11:25.604		\N
clzqvj00l000cejup2alv4anl	589	Ministry of Health					2024-08-12 10:51:42.934	2024-08-13 07:11:25.605		\N
clzqvj00m000dejuppxgtyg6x	590	Ministry of Health					2024-08-12 10:51:42.935	2024-08-13 07:11:25.606		\N
clzqvj00o000eejuprd43yxpp	591	Ministry of Health					2024-08-12 10:51:42.936	2024-08-13 07:11:25.607		\N
clzqvj00p000fejup0kffawb2	592	Ministry of Health					2024-08-12 10:51:42.937	2024-08-13 07:11:25.608		\N
clzqvj00q000gejupet8pxn1p	593	Ministry of Health					2024-08-12 10:51:42.938	2024-08-13 07:11:25.609		\N
clzqvj00r000hejup2vao9qud	594	Ministry of Health					2024-08-12 10:51:42.939	2024-08-13 07:11:25.61		\N
clzqvj00t000jejupcmof09ez	596	Ministry of Health					2024-08-12 10:51:42.941	2024-08-13 07:11:25.611		\N
clzqvj00t000kejupwftoorud	597	Ministry of Health					2024-08-12 10:51:42.942	2024-08-13 07:11:25.612		\N
clzqvj00u000lejupujlfiqrl	598	Ministry of Health					2024-08-12 10:51:42.943	2024-08-13 07:11:25.613		\N
clzqvj00v000mejupee4pfws4	599	Ministry of Health					2024-08-12 10:51:42.944	2024-08-13 07:11:25.614		\N
clzqvj00w000nejuptecmbi3p	606	Ministry of Health					2024-08-12 10:51:42.945	2024-08-13 07:11:25.615		\N
clzqvj00x000oejupxtrwwbrg	607	Ministry of Health					2024-08-12 10:51:42.946	2024-08-13 07:11:25.616		\N
clzqvj00y000pejupx0trb8am	273	Royal Hospital					2024-08-12 10:51:42.947	2024-08-13 07:11:25.617		\N
clzqvj00z000qejupfgqo9o03	634	SQCCC-GUEST					2024-08-12 10:51:42.948	2024-08-13 07:11:25.618		\N
clzqvj011000sejupukzcwmyu	623	Mall of Oman					2024-08-12 10:51:42.95	2024-08-13 07:11:25.62		\N
clzqvj013000uejup1v1qh1y1	105	Khoula Hospital					2024-08-12 10:51:42.952	2024-08-13 07:11:25.622		\N
clzqvj014000vejup3dtsw03j	104	Park-4					2024-08-12 10:51:42.953	2024-08-13 07:11:25.623		\N
clzqvj015000wejupv2crcgeu	638	Bank Nizwa					2024-08-12 10:51:42.954	2024-08-13 07:11:25.623		\N
clzqvj016000xejup6jou9qrt	346	Oman Convention and Exhibition Centre					2024-08-12 10:51:42.955	2024-08-13 07:11:25.624		\N
clzqvj017000yejupdx6s64lt	625	PDO MAF CAMP WiFi					2024-08-12 10:51:42.956	2024-08-13 07:11:25.625		\N
clzqvj018000zejupyssndgx4	628	Salalah Garden Mall					2024-08-12 10:51:42.957	2024-08-13 07:11:25.626		\N
clzqvj0190010ejupeu4pwdkw	151	Nissan					2024-08-12 10:51:42.958	2024-08-13 07:11:25.627		\N
clzqvj01a0011ejupi0bho4a9	241	Ministry Of Higher Education					2024-08-12 10:51:42.959	2024-08-13 07:11:25.628		\N
clzqvj01b0012ejup8p3undyn	166	Bank Muscat MBD					2024-08-12 10:51:42.96	2024-08-13 07:11:25.629		\N
clzqvj01c0013ejuppjx4oddr	167	Bank Muscat Al Khoudh					2024-08-12 10:51:42.961	2024-08-13 07:11:25.63		\N
clzqvj01d0014ejupxzw14ale	168	Bank Muscat Sohar					2024-08-12 10:51:42.962	2024-08-13 07:11:25.631		\N
clzqvj01e0015ejupotv3iphn	169	Bank Muscat Royal Opera					2024-08-12 10:51:42.963	2024-08-13 07:11:25.632		\N
clzqvj01f0016ejupndgpvsi8	170	Bank Muscat SQU					2024-08-12 10:51:42.964	2024-08-13 07:11:25.633		\N
clzqvj01g0017ejupsamaclaq	171	Bank Muscat Barkha					2024-08-12 10:51:42.965	2024-08-13 07:11:25.634		\N
clzqvj01h0018ejupf6mgz3cg	172	Bank Muscat Bait Al reem					2024-08-12 10:51:42.966	2024-08-13 07:11:25.635		\N
clzqvj01i0019ejupd8cdmkv8	173	Bank Muscat Sur					2024-08-12 10:51:42.967	2024-08-13 07:11:25.636		\N
clzqvj01j001aejupkb6jhwu8	174	Bank Muscat Salalah					2024-08-12 10:51:42.968	2024-08-13 07:11:25.637		\N
clzqvj01k001bejupki4f3kq8	175	Bank Muscat Firq					2024-08-12 10:51:42.969	2024-08-13 07:11:25.637		\N
clzqvj01m001dejupvxcaxr7x	177	Bank Muscat Ibri					2024-08-12 10:51:42.971	2024-08-13 07:11:25.639		\N
clzqvj01n001eejupu045oden	180	Bank Muscat Alkhuwair					2024-08-12 10:51:42.972	2024-08-13 07:11:25.64		\N
clzqvj01o001fejup90b1o91s	181	Bank Muscat Falaj Al Qabail					2024-08-12 10:51:42.972	2024-08-13 07:11:25.641		\N
clzqvj01p001gejup85b1shjv	336	Burjeel Hospital					2024-08-12 10:51:42.973	2024-08-13 07:11:25.642		\N
clzqvj01q001hejupzj3a6ebp	801	Mwasalat					2024-08-12 10:51:42.974	2024-08-13 07:11:25.643		\N
clzqvj01r001iejupyfuokylo	802	Mwasalat					2024-08-12 10:51:42.975	2024-08-13 07:11:25.644		\N
clzqvj01s001jejupgwbrg9zd	803	Mwasalat					2024-08-12 10:51:42.976	2024-08-13 07:11:25.645		\N
clzqvj01t001kejup92mxk4if	804	Mwasalat					2024-08-12 10:51:42.977	2024-08-13 07:11:25.646		\N
clzqvj01u001lejup84bodw6y	805	Mwasalat					2024-08-12 10:51:42.978	2024-08-13 07:11:25.647		\N
clzqvj01v001mejupx1uq49oe	806	Mwasalat					2024-08-12 10:51:42.979	2024-08-13 07:11:25.648		\N
clzqvj01w001nejupkplewsxl	807	Mwasalat					2024-08-12 10:51:42.98	2024-08-13 07:11:25.649		\N
clzqvj01x001oejupkf1ofrtg	808	Mwasalat					2024-08-12 10:51:42.981	2024-08-13 07:11:25.65		\N
clzqvj01y001pejuppvfdj1cw	809	Mwasalat					2024-08-12 10:51:42.982	2024-08-13 07:11:25.651		\N
clzqvj01z001qejupojh2h9j8	810	Mwasalat					2024-08-12 10:51:42.983	2024-08-13 07:11:25.652		\N
clzqvj020001rejup5rvh9dl3	811	Mwasalat					2024-08-12 10:51:42.984	2024-08-13 07:11:25.652		\N
clzqvj021001sejupysvdwyqo	812	Mwasalat					2024-08-12 10:51:42.985	2024-08-13 07:11:25.653		\N
clzqvj022001tejup7niq84i2	813	Mwasalat					2024-08-12 10:51:42.986	2024-08-13 07:11:25.654		\N
clzqvj023001uejupja7g9nqp	814	Mwasalat					2024-08-12 10:51:42.987	2024-08-13 07:11:25.655		\N
clzqvj023001vejupnza10pye	815	Mwasalat					2024-08-12 10:51:42.988	2024-08-13 07:11:25.656		\N
clzqvj024001wejup1izv0wu3	816	Mwasalat					2024-08-12 10:51:42.989	2024-08-13 07:11:25.657		\N
clzqvj025001xejupbxlfzb2z	817	Mwasalat					2024-08-12 10:51:42.99	2024-08-13 07:11:25.658		\N
clzqvj026001yejupanemvpos	818	Mwasalat					2024-08-12 10:51:42.991	2024-08-13 07:11:25.659		\N
clzqvj027001zejupn3bmyt6c	819	Mwasalat					2024-08-12 10:51:42.992	2024-08-13 07:11:25.66		\N
clzqvj00b0002ejupebcm7t3i	1002	Mwasalat					2024-08-12 10:51:42.923	2024-08-13 07:11:25.829		\N
clzqvj00c0003ejupf1op8pmp	102	Al Wadi Kabeer Park-Testing					2024-08-12 10:51:42.924	2024-08-13 07:11:25.596		\N
clzqvj02a0022ejup5jeenc29	822	Mwasalat					2024-08-12 10:51:42.995	2024-08-13 07:11:25.663		\N
clzqvj02b0023ejup5my072qy	823	Mwasalat					2024-08-12 10:51:42.996	2024-08-13 07:11:25.664		\N
clzqvj02c0024ejuph0ynhr7y	824	Mwasalat					2024-08-12 10:51:42.996	2024-08-13 07:11:25.664		\N
clzqvj02d0025ejupe7f38ef2	825	Mwasalat					2024-08-12 10:51:42.997	2024-08-13 07:11:25.665		\N
clzqvj02e0026ejupcgi2vnew	826	Mwasalat					2024-08-12 10:51:42.998	2024-08-13 07:11:25.666		\N
clzqvj02f0027ejuph2s1f3me	827	Mwasalat					2024-08-12 10:51:42.999	2024-08-13 07:11:25.667		\N
clzqvj02g0028ejupit2fwfia	828	Mwasalat					2024-08-12 10:51:43	2024-08-13 07:11:25.668		\N
clzqvj02h0029ejupo3qpux10	829	Mwasalat					2024-08-12 10:51:43.001	2024-08-13 07:11:25.669		\N
clzqvj02i002aejup7pwsw06d	830	Mwasalat					2024-08-12 10:51:43.002	2024-08-13 07:11:25.67		\N
clzqvj02j002bejuph26nu1hp	831	Mwasalat					2024-08-12 10:51:43.003	2024-08-13 07:11:25.671		\N
clzqvj02j002cejupdwzhf7ir	832	Mwasalat					2024-08-12 10:51:43.004	2024-08-13 07:11:25.672		\N
clzqvj02k002dejup1qsec3c4	833	Mwasalat					2024-08-12 10:51:43.005	2024-08-13 07:11:25.673		\N
clzqvj02l002eejup9dm7zqr4	834	Mwasalat					2024-08-12 10:51:43.006	2024-08-13 07:11:25.674		\N
clzqvj02m002fejupku4pkv6y	835	Mwasalat					2024-08-12 10:51:43.007	2024-08-13 07:11:25.675		\N
clzqvj02n002gejupdp5y4ug3	836	Mwasalat					2024-08-12 10:51:43.008	2024-08-13 07:11:25.676		\N
clzqvj02o002hejupa8ghx1f5	837	Mwasalat					2024-08-12 10:51:43.009	2024-08-13 07:11:25.677		\N
clzqvj02q002jejupnpu75qx5	839	Mwasalat					2024-08-12 10:51:43.01	2024-08-13 07:11:25.678		\N
clzqvj02r002kejupz14k4z30	840	Mwasalat					2024-08-12 10:51:43.011	2024-08-13 07:11:25.679		\N
clzqvj02s002lejupnwc030t3	841	Mwasalat					2024-08-12 10:51:43.012	2024-08-13 07:11:25.68		\N
clzqvj02t002mejupk0aue1ho	842	Mwasalat					2024-08-12 10:51:43.013	2024-08-13 07:11:25.681		\N
clzqvj02u002nejupea5m0ibx	843	Mwasalat					2024-08-12 10:51:43.014	2024-08-13 07:11:25.682		\N
clzqvj02v002oejupqc7k02mc	844	Mwasalat					2024-08-12 10:51:43.015	2024-08-13 07:11:25.683		\N
clzqvj02w002pejupmdoa3di4	845	Mwasalat					2024-08-12 10:51:43.016	2024-08-13 07:11:25.684		\N
clzqvj02x002qejupyeo2l0zm	846	Mwasalat					2024-08-12 10:51:43.017	2024-08-13 07:11:25.685		\N
clzqvj02y002rejup687wc7he	847	Mwasalat					2024-08-12 10:51:43.018	2024-08-13 07:11:25.686		\N
clzqvj02z002sejup8oj3urc7	848	Mwasalat					2024-08-12 10:51:43.019	2024-08-13 07:11:25.687		\N
clzqvj030002tejupozeagxkz	849	Mwasalat					2024-08-12 10:51:43.02	2024-08-13 07:11:25.688		\N
clzqvj031002uejupl5mjddp4	850	Mwasalat					2024-08-12 10:51:43.021	2024-08-13 07:11:25.689		\N
clzqvj032002vejupseihw3es	851	Mwasalat					2024-08-12 10:51:43.022	2024-08-13 07:11:25.69		\N
clzqvj033002wejupcpnjd037	852	Mwasalat					2024-08-12 10:51:43.023	2024-08-13 07:11:25.691		\N
clzqvj034002xejup1zirfxey	853	Mwasalat					2024-08-12 10:51:43.024	2024-08-13 07:11:25.691		\N
clzqvj035002yejup7cm3l6eu	854	Mwasalat					2024-08-12 10:51:43.025	2024-08-13 07:11:25.692		\N
clzqvj036002zejup4wdwv52x	855	Mwasalat					2024-08-12 10:51:43.026	2024-08-13 07:11:25.693		\N
clzqvj0370030ejupztviksi1	856	Mwasalat					2024-08-12 10:51:43.027	2024-08-13 07:11:25.694		\N
clzqvj0380031ejupiwtvcqd8	857	Mwasalat					2024-08-12 10:51:43.028	2024-08-13 07:11:25.695		\N
clzqvj0390032ejupcm5cqjiw	858	Mwasalat					2024-08-12 10:51:43.029	2024-08-13 07:11:25.696		\N
clzqvj03a0033ejup3aws7fs7	859	Mwasalat					2024-08-12 10:51:43.03	2024-08-13 07:11:25.697		\N
clzqvj03b0034ejup1lxfv3z1	860	Mwasalat					2024-08-12 10:51:43.031	2024-08-13 07:11:25.698		\N
clzqvj03c0035ejupg20gvxey	861	Mwasalat					2024-08-12 10:51:43.032	2024-08-13 07:11:25.699		\N
clzqvj03d0036ejupfj7u9mle	862	Mwasalat					2024-08-12 10:51:43.033	2024-08-13 07:11:25.7		\N
clzqvj03e0037ejupbma831ke	863	Mwasalat					2024-08-12 10:51:43.034	2024-08-13 07:11:25.701		\N
clzqvj03f0038ejupb595o9wv	864	Mwasalat					2024-08-12 10:51:43.035	2024-08-13 07:11:25.702		\N
clzqvj03h003aejupkfn164j9	866	Mwasalat					2024-08-12 10:51:43.037	2024-08-13 07:11:25.704		\N
clzqvj03i003bejup8yikmu43	867	Mwasalat					2024-08-12 10:51:43.038	2024-08-13 07:11:25.705		\N
clzqvj03j003cejup2lll9nvt	868	Mwasalat					2024-08-12 10:51:43.039	2024-08-13 07:11:25.705		\N
clzqvj03k003dejupbpscdwfs	869	Mwasalat					2024-08-12 10:51:43.04	2024-08-13 07:11:25.706		\N
clzqvj03l003eejuph3enzrfx	870	Mwasalat					2024-08-12 10:51:43.041	2024-08-13 07:11:25.707		\N
clzqvj03m003fejupn3wh3hgn	871	Mwasalat					2024-08-12 10:51:43.042	2024-08-13 07:11:25.708		\N
clzqvj03n003gejup10hxxna1	872	Mwasalat					2024-08-12 10:51:43.043	2024-08-13 07:11:25.709		\N
clzqvj03o003hejupp6y65ptn	873	Mwasalat					2024-08-12 10:51:43.044	2024-08-13 07:11:25.71		\N
clzqvj03o003iejup2n1ls0q3	874	Mwasalat					2024-08-12 10:51:43.045	2024-08-13 07:11:25.711		\N
clzqvj03p003jejupkatujs2p	875	Mwasalat					2024-08-12 10:51:43.046	2024-08-13 07:11:25.712		\N
clzqvj03q003kejupjs0dvk6t	876	Mwasalat					2024-08-12 10:51:43.047	2024-08-13 07:11:25.713		\N
clzqvj03r003lejupjf98fci8	877	Mwasalat					2024-08-12 10:51:43.048	2024-08-13 07:11:25.714		\N
clzqvj03s003mejupgfrahcce	878	Mwasalat					2024-08-12 10:51:43.049	2024-08-13 07:11:25.715		\N
clzqvj03t003nejupnt16s9q4	879	Mwasalat					2024-08-12 10:51:43.05	2024-08-13 07:11:25.716		\N
clzqvj03u003oejupnqtc8joo	880	Mwasalat					2024-08-12 10:51:43.051	2024-08-13 07:11:25.717		\N
clzqvj03v003pejupgv8km7lt	881	Mwasalat					2024-08-12 10:51:43.052	2024-08-13 07:11:25.717		\N
clzqvj03w003qejupfsh3sj22	882	Mwasalat					2024-08-12 10:51:43.053	2024-08-13 07:11:25.718		\N
clzqvj03x003rejup4fuyjswd	883	Mwasalat					2024-08-12 10:51:43.054	2024-08-13 07:11:25.719		\N
clzqvj03y003sejupfxakquxg	884	Mwasalat					2024-08-12 10:51:43.055	2024-08-13 07:11:25.72		\N
clzqvj03z003tejup4b8rj54s	885	Mwasalat					2024-08-12 10:51:43.056	2024-08-13 07:11:25.721		\N
clzqvj040003uejup4i5ospbl	886	Mwasalat					2024-08-12 10:51:43.057	2024-08-13 07:11:25.722		\N
clzqvj041003vejup8tj6gngu	887	Mwasalat					2024-08-12 10:51:43.057	2024-08-13 07:11:25.723		\N
clzqvj042003wejup0qyvpma6	888	Mwasalat					2024-08-12 10:51:43.058	2024-08-13 07:11:25.724		\N
clzqvj043003xejup7sid9rub	889	Mwasalat					2024-08-12 10:51:43.059	2024-08-13 07:11:25.725		\N
clzqvj044003yejupbfi3c7k0	890	Mwasalat					2024-08-12 10:51:43.06	2024-08-13 07:11:25.726		\N
clzqvj045003zejupjfw7nrqx	891	Mwasalat					2024-08-12 10:51:43.061	2024-08-13 07:11:25.727		\N
clzqvj0470041ejup2n7wnkd4	893	Mwasalat					2024-08-12 10:51:43.063	2024-08-13 07:11:25.728		\N
clzqvj0480042ejupetrf8j2w	894	Mwasalat					2024-08-12 10:51:43.064	2024-08-13 07:11:25.729		\N
clzqvj0290021ejupjkvyhp6r	821	Mwasalat					2024-08-12 10:51:42.994	2024-08-13 07:11:25.662		\N
clzqvj04b0045ejup6haiymh8	897	Mwasalat					2024-08-12 10:51:43.067	2024-08-13 07:11:25.732		\N
clzqvj04c0046ejuplgu89632	898	Mwasalat					2024-08-12 10:51:43.068	2024-08-13 07:11:25.733		\N
clzqvj04d0047ejupt12x9crw	899	Mwasalat					2024-08-12 10:51:43.069	2024-08-13 07:11:25.734		\N
clzqvj04e0048ejupoov0kua9	900	Mwasalat					2024-08-12 10:51:43.07	2024-08-13 07:11:25.735		\N
clzqvj04f0049ejupisard6f3	901	Mwasalat					2024-08-12 10:51:43.071	2024-08-13 07:11:25.736		\N
clzqvj04g004aejupveb3x2ih	902	Mwasalat					2024-08-12 10:51:43.072	2024-08-13 07:11:25.737		\N
clzqvj04h004bejupby8537lp	903	Mwasalat					2024-08-12 10:51:43.073	2024-08-13 07:11:25.738		\N
clzqvj04i004cejupb2stsnwc	904	Mwasalat					2024-08-12 10:51:43.074	2024-08-13 07:11:25.739		\N
clzqvj04i004dejupmb4ykn87	905	Mwasalat					2024-08-12 10:51:43.075	2024-08-13 07:11:25.739		\N
clzqvj04j004eejup2u0gdqbl	906	Mwasalat					2024-08-12 10:51:43.076	2024-08-13 07:11:25.74		\N
clzqvj04k004fejuph8pphw25	907	Mwasalat					2024-08-12 10:51:43.077	2024-08-13 07:11:25.741		\N
clzqvj04l004gejupj0h2fwrd	908	Mwasalat					2024-08-12 10:51:43.078	2024-08-13 07:11:25.742		\N
clzqvj04m004hejuptbho77hc	909	Mwasalat					2024-08-12 10:51:43.079	2024-08-13 07:11:25.743		\N
clzqvj04n004iejupnfn7nsu4	910	Mwasalat					2024-08-12 10:51:43.08	2024-08-13 07:11:25.744		\N
clzqvj04o004jejupe8qa5xya	911	Mwasalat					2024-08-12 10:51:43.081	2024-08-13 07:11:25.745		\N
clzqvj04p004kejupux4kcb80	912	Mwasalat					2024-08-12 10:51:43.081	2024-08-13 07:11:25.746		\N
clzqvj04r004mejupm4wuczdu	914	Mwasalat					2024-08-12 10:51:43.083	2024-08-13 07:11:25.748		\N
clzqvj04s004nejupxy1iy4au	915	Mwasalat					2024-08-12 10:51:43.084	2024-08-13 07:11:25.749		\N
clzqvj04t004oejupej27jtim	916	Mwasalat					2024-08-12 10:51:43.085	2024-08-13 07:11:25.75		\N
clzqvj04u004pejup5qhxde8k	917	Mwasalat					2024-08-12 10:51:43.086	2024-08-13 07:11:25.751		\N
clzqvj04v004qejupy771cekv	918	Mwasalat					2024-08-12 10:51:43.087	2024-08-13 07:11:25.751		\N
clzqvj04w004rejupopipvhap	919	Mwasalat					2024-08-12 10:51:43.088	2024-08-13 07:11:25.752		\N
clzqvj04x004sejupws2vxbjp	920	Mwasalat					2024-08-12 10:51:43.089	2024-08-13 07:11:25.753		\N
clzqvj04x004tejupu0wa35fr	921	Mwasalat					2024-08-12 10:51:43.09	2024-08-13 07:11:25.754		\N
clzqvj04y004uejupa7gd3av1	922	Mwasalat					2024-08-12 10:51:43.091	2024-08-13 07:11:25.755		\N
clzqvj04z004vejupze2pyt5i	923	Mwasalat					2024-08-12 10:51:43.092	2024-08-13 07:11:25.756		\N
clzqvj050004wejupexkxpvhe	924	Mwasalat					2024-08-12 10:51:43.093	2024-08-13 07:11:25.757		\N
clzqvj051004xejupe25yii3n	925	Mwasalat					2024-08-12 10:51:43.094	2024-08-13 07:11:25.758		\N
clzqvj052004yejupvv2b964f	926	Mwasalat					2024-08-12 10:51:43.095	2024-08-13 07:11:25.759		\N
clzqvj053004zejup2hwzpi9o	927	Mwasalat					2024-08-12 10:51:43.096	2024-08-13 07:11:25.76		\N
clzqvj0540050ejupgcgdqvwt	928	Mwasalat					2024-08-12 10:51:43.097	2024-08-13 07:11:25.76		\N
clzqvj0550051ejuphwdbp8fz	929	Mwasalat					2024-08-12 10:51:43.097	2024-08-13 07:11:25.761		\N
clzqvj0560052ejupk2kgaq2t	930	Mwasalat					2024-08-12 10:51:43.098	2024-08-13 07:11:25.762		\N
clzqvj0570053ejupmwj15f82	931	Mwasalat					2024-08-12 10:51:43.099	2024-08-13 07:11:25.763		\N
clzqvj0580054ejupk4elvfn5	932	Mwasalat					2024-08-12 10:51:43.1	2024-08-13 07:11:25.764		\N
clzqvj0590055ejupwndpq71d	933	Mwasalat					2024-08-12 10:51:43.101	2024-08-13 07:11:25.765		\N
clzqvj05a0056ejuppv529sgl	934	Mwasalat					2024-08-12 10:51:43.102	2024-08-13 07:11:25.766		\N
clzqvj05b0057ejup0ntomx14	935	Mwasalat					2024-08-12 10:51:43.103	2024-08-13 07:11:25.767		\N
clzqvj05c0058ejupm9pq869a	936	Mwasalat					2024-08-12 10:51:43.104	2024-08-13 07:11:25.768		\N
clzqvj05d0059ejupe3hdauam	937	Mwasalat					2024-08-12 10:51:43.105	2024-08-13 07:11:25.769		\N
clzqvj05e005aejuptu81hf8t	938	Mwasalat					2024-08-12 10:51:43.106	2024-08-13 07:11:25.77		\N
clzqvj05f005bejupjwo400hd	939	Mwasalat					2024-08-12 10:51:43.107	2024-08-13 07:11:25.771		\N
clzqvj05h005dejupqn4wcdo4	941	Mwasalat					2024-08-12 10:51:43.109	2024-08-13 07:11:25.773		\N
clzqvj05i005eejup22ap1epo	942	Mwasalat					2024-08-12 10:51:43.11	2024-08-13 07:11:25.774		\N
clzqvj05i005fejup6v7lw2o0	943	Mwasalat					2024-08-12 10:51:43.111	2024-08-13 07:11:25.774		\N
clzqvj05j005gejupdtxwr1d3	944	Mwasalat					2024-08-12 10:51:43.112	2024-08-13 07:11:25.775		\N
clzqvj05k005hejupnffla32p	945	Mwasalat					2024-08-12 10:51:43.113	2024-08-13 07:11:25.776		\N
clzqvj05l005iejup3aoetak5	946	Mwasalat					2024-08-12 10:51:43.114	2024-08-13 07:11:25.777		\N
clzqvj05m005jejup4wtyx48c	947	Mwasalat					2024-08-12 10:51:43.115	2024-08-13 07:11:25.778		\N
clzqvj05n005kejupy7nitcsi	948	Mwasalat					2024-08-12 10:51:43.116	2024-08-13 07:11:25.779		\N
clzqvj05o005lejupgnwkuiym	949	Mwasalat					2024-08-12 10:51:43.116	2024-08-13 07:11:25.78		\N
clzqvj05p005mejup34u3httt	950	Mwasalat					2024-08-12 10:51:43.117	2024-08-13 07:11:25.781		\N
clzqvj05q005nejuppub2f8rg	951	Mwasalat					2024-08-12 10:51:43.118	2024-08-13 07:11:25.782		\N
clzqvj05r005oejup495ml2a6	952	Mwasalat					2024-08-12 10:51:43.119	2024-08-13 07:11:25.783		\N
clzqvj05s005pejupxj7qf1ae	953	Mwasalat					2024-08-12 10:51:43.12	2024-08-13 07:11:25.784		\N
clzqvj05t005qejupgvs83ext	954	Mwasalat					2024-08-12 10:51:43.121	2024-08-13 07:11:25.785		\N
clzqvj05u005rejup1whwsx81	955	Mwasalat					2024-08-12 10:51:43.122	2024-08-13 07:11:25.786		\N
clzqvj05v005sejupgthfoavs	956	Mwasalat					2024-08-12 10:51:43.123	2024-08-13 07:11:25.787		\N
clzqvj05w005tejupraasqmbk	957	Mwasalat					2024-08-12 10:51:43.124	2024-08-13 07:11:25.787		\N
clzqvj05w005uejupordkc3sb	958	Mwasalat					2024-08-12 10:51:43.125	2024-08-13 07:11:25.788		\N
clzqvj05x005vejupx202o3yc	959	Mwasalat					2024-08-12 10:51:43.126	2024-08-13 07:11:25.789		\N
clzqvj05y005wejupbpq8bskw	960	Mwasalat					2024-08-12 10:51:43.127	2024-08-13 07:11:25.79		\N
clzqvj05z005xejupti8jway5	961	Mwasalat					2024-08-12 10:51:43.128	2024-08-13 07:11:25.791		\N
clzqvj060005yejupl216jryl	962	Mwasalat					2024-08-12 10:51:43.129	2024-08-13 07:11:25.792		\N
clzqvj061005zejup9da594d3	963	Mwasalat					2024-08-12 10:51:43.13	2024-08-13 07:11:25.793		\N
clzqvj0620060ejup9tykdbjt	964	Mwasalat					2024-08-12 10:51:43.131	2024-08-13 07:11:25.794		\N
clzqvj0630061ejupalqmj4nu	965	Mwasalat					2024-08-12 10:51:43.131	2024-08-13 07:11:25.795		\N
clzqvj0640062ejupjwf6pxou	966	Mwasalat					2024-08-12 10:51:43.132	2024-08-13 07:11:25.796		\N
clzqvj0660064ejupbtgap3oj	968	Mwasalat					2024-08-12 10:51:43.134	2024-08-13 07:11:25.798		\N
clzqvj0670065ejupx9467o9o	969	Mwasalat					2024-08-12 10:51:43.135	2024-08-13 07:11:25.799		\N
clzqvj04a0044ejupgdv2khah	896	Mwasalat					2024-08-12 10:51:43.066	2024-08-13 07:11:25.731		\N
clzqvj0690067ejupuaow9ftq	971	Mwasalat					2024-08-12 10:51:43.137	2024-08-13 07:11:25.8		\N
clzqvj06a0068ejupl8bc6k1a	972	Mwasalat					2024-08-12 10:51:43.138	2024-08-13 07:11:25.801		\N
clzqvj06b0069ejupzc809nyt	973	Mwasalat					2024-08-12 10:51:43.139	2024-08-13 07:11:25.802		\N
clzqvj06b006aejup1ycyy68w	974	Mwasalat					2024-08-12 10:51:43.14	2024-08-13 07:11:25.803		\N
clzqvj06c006bejuppkkr5a2c	975	Mwasalat					2024-08-12 10:51:43.141	2024-08-13 07:11:25.804		\N
clzqvj06d006cejupmnc8o2ry	976	Mwasalat					2024-08-12 10:51:43.142	2024-08-13 07:11:25.805		\N
clzqvj06e006dejupxbjcx7jn	977	Mwasalat					2024-08-12 10:51:43.143	2024-08-13 07:11:25.806		\N
clzqvj06f006eejup9tvv8bmm	978	Mwasalat					2024-08-12 10:51:43.144	2024-08-13 07:11:25.807		\N
clzqvj06g006fejupf5jaznx8	979	Mwasalat					2024-08-12 10:51:43.145	2024-08-13 07:11:25.808		\N
clzqvj06h006gejupediakryn	980	Mwasalat					2024-08-12 10:51:43.146	2024-08-13 07:11:25.809		\N
clzqvj06i006hejuptb0pplnp	981	Mwasalat					2024-08-12 10:51:43.147	2024-08-13 07:11:25.81		\N
clzqvj06j006iejuputiwkp8i	982	Mwasalat					2024-08-12 10:51:43.148	2024-08-13 07:11:25.811		\N
clzqvj06k006jejupuos70c3d	983	Mwasalat					2024-08-12 10:51:43.149	2024-08-13 07:11:25.812		\N
clzqvj06l006kejupvr2q34t6	984	Mwasalat					2024-08-12 10:51:43.149	2024-08-13 07:11:25.813		\N
clzqvj06m006lejupzhcp5r9j	985	Mwasalat					2024-08-12 10:51:43.15	2024-08-13 07:11:25.814		\N
clzqvj06n006mejupjr55zuf8	986	Mwasalat					2024-08-12 10:51:43.151	2024-08-13 07:11:25.815		\N
clzqvj06p006oejupohoz2tlk	988	Mwasalat					2024-08-12 10:51:43.153	2024-08-13 07:11:25.816		\N
clzqvj06q006pejupx864au82	989	Mwasalat					2024-08-12 10:51:43.154	2024-08-13 07:11:25.817		\N
clzqvj06r006qejupedifk99k	990	Mwasalat					2024-08-12 10:51:43.155	2024-08-13 07:11:25.818		\N
clzqvj06s006rejupgc6r0f5b	991	Mwasalat					2024-08-12 10:51:43.156	2024-08-13 07:11:25.819		\N
clzqvj06t006sejuphf4n3d89	992	Mwasalat					2024-08-12 10:51:43.157	2024-08-13 07:11:25.82		\N
clzqvj06u006tejupmaqvztav	993	Mwasalat					2024-08-12 10:51:43.158	2024-08-13 07:11:25.821		\N
clzqvj06u006uejuplki9d60d	994	Mwasalat					2024-08-12 10:51:43.159	2024-08-13 07:11:25.822		\N
clzqvj06v006vejupsjcvd3pq	995	Mwasalat					2024-08-12 10:51:43.16	2024-08-13 07:11:25.823		\N
clzqvj06w006wejupjsbhhrhq	996	Mwasalat					2024-08-12 10:51:43.161	2024-08-13 07:11:25.824		\N
clzqvj06x006xejupbfyy7opm	997	Mwasalat					2024-08-12 10:51:43.162	2024-08-13 07:11:25.825		\N
clzqvj06y006yejupowcgavvf	998	Mwasalat					2024-08-12 10:51:43.163	2024-08-13 07:11:25.826		\N
clzqvj06z006zejupjbtb4h4t	999	Mwasalat					2024-08-12 10:51:43.164	2024-08-13 07:11:25.827		\N
clzqvj0700070ejupmwlaqj68	1000	Mwasalat					2024-08-12 10:51:43.165	2024-08-13 07:11:25.828		\N
clzqvj0730073ejupyleftnui	1003	Mwasalat					2024-08-12 10:51:43.167	2024-08-13 07:11:25.83		\N
clzqvj0740074ejupfxzn4c9t	1004	Mwasalat					2024-08-12 10:51:43.168	2024-08-13 07:11:25.831		\N
clzqvj0750075ejupfj75ku8d	1005	Mwasalat					2024-08-12 10:51:43.169	2024-08-13 07:11:25.832		\N
clzqvj0760076ejupitplh4qc	1006	Mwasalat					2024-08-12 10:51:43.17	2024-08-13 07:11:25.833		\N
clzqvj0770077ejupm2u9qsvg	1007	Mwasalat					2024-08-12 10:51:43.171	2024-08-13 07:11:25.834		\N
clzqvj0770078ejup8x47acyh	1008	Mwasalat					2024-08-12 10:51:43.172	2024-08-13 07:11:25.835		\N
clzqvj0780079ejupvuan50v8	1009	Mwasalat					2024-08-12 10:51:43.173	2024-08-13 07:11:25.836		\N
clzqvj079007aejupolrnmivp	1010	Mwasalat					2024-08-12 10:51:43.174	2024-08-13 07:11:25.837		\N
clzqvj07a007bejupsmnd6tit	1011	Mwasalat					2024-08-12 10:51:43.175	2024-08-13 07:11:25.838		\N
clzqvj07b007cejupzcdekwl2	1012	Mwasalat					2024-08-12 10:51:43.176	2024-08-13 07:11:25.839		\N
clzqvj07c007dejupd8dm0b3o	1013	Mwasalat					2024-08-12 10:51:43.177	2024-08-13 07:11:25.84		\N
clzqvj07d007eejupf3oe5wbg	1014	Mwasalat					2024-08-12 10:51:43.177	2024-08-13 07:11:25.841		\N
clzqvj07e007fejupycsr8xp9	1015	Mwasalat					2024-08-12 10:51:43.178	2024-08-13 07:11:25.842		\N
clzqvj07g007hejupritp9lvt	1017	Mwasalat					2024-08-12 10:51:43.18	2024-08-13 07:11:25.843		\N
clzqvj07g007iejupfgf4bv9h	1018	Mwasalat					2024-08-12 10:51:43.181	2024-08-13 07:11:25.844		\N
clzqvj07h007jejup94wcylkm	1019	Mwasalat					2024-08-12 10:51:43.182	2024-08-13 07:11:25.845		\N
clzqvj07i007kejupkm47b2h6	1020	Mwasalat					2024-08-12 10:51:43.183	2024-08-13 07:11:25.846		\N
clzqvj07j007lejup950v2q2o	1021	Mwasalat					2024-08-12 10:51:43.184	2024-08-13 07:11:25.847		\N
clzqvj07k007mejup6nejaipn	1022	Mwasalat					2024-08-12 10:51:43.185	2024-08-13 07:11:25.848		\N
clzqvj07l007nejup5ds4xz1r	1023	Mwasalat					2024-08-12 10:51:43.186	2024-08-13 07:11:25.849		\N
clzqvj07m007oejupbszemsle	1024	Mwasalat					2024-08-12 10:51:43.186	2024-08-13 07:11:25.85		\N
clzqvj07n007pejuponmavbsc	1025	Mwasalat					2024-08-12 10:51:43.187	2024-08-13 07:11:25.851		\N
clzqvj07o007qejupyjoxqgh6	1026	Mwasalat					2024-08-12 10:51:43.188	2024-08-13 07:11:25.852		\N
clzqvj07p007rejupqiuusj1n	1027	Mwasalat					2024-08-12 10:51:43.189	2024-08-13 07:11:25.853		\N
clzqvj07q007sejup4xqroudt	1028	Mwasalat					2024-08-12 10:51:43.19	2024-08-13 07:11:25.854		\N
clzqvj07q007tejupwddionjy	1029	Mwasalat					2024-08-12 10:51:43.191	2024-08-13 07:11:25.855		\N
clzqvj07r007uejupii6tvd2l	1030	Mwasalat					2024-08-12 10:51:43.192	2024-08-13 07:11:25.855		\N
clzqvj07s007vejupwm2owy56	1031	Mwasalat					2024-08-12 10:51:43.193	2024-08-13 07:11:25.856		\N
clzqvj07t007wejup3ra0i6yh	1032	Mwasalat					2024-08-12 10:51:43.194	2024-08-13 07:11:25.857		\N
clzqvj07u007xejupc6uodkyl	1033	Mwasalat					2024-08-12 10:51:43.195	2024-08-13 07:11:25.858		\N
clzqvj07v007yejupdn5z5ouz	1034	Mwasalat					2024-08-12 10:51:43.196	2024-08-13 07:11:25.859		\N
clzqvj07w007zejupxri0k4jv	1035	Mwasalat					2024-08-12 10:51:43.197	2024-08-13 07:11:25.86		\N
clzqvj07x0080ejup1zmjq4rv	1036	Mwasalat					2024-08-12 10:51:43.197	2024-08-13 07:11:25.861		\N
clzqvj07y0081ejupvir2q5by	1037	Mwasalat					2024-08-12 10:51:43.198	2024-08-13 07:11:25.862		\N
clzqvj07z0082ejupdzxx7w2i	1038	Mwasalat					2024-08-12 10:51:43.199	2024-08-13 07:11:25.863		\N
clzqvj0800083ejuppz3cmx1p	1039	Mwasalat					2024-08-12 10:51:43.2	2024-08-13 07:11:25.864		\N
clzqvj0810084ejupwq9e6265	1040	Mwasalat					2024-08-12 10:51:43.201	2024-08-13 07:11:25.865		\N
clzqvj0820085ejuph6d3lg7m	1041	Mwasalat					2024-08-12 10:51:43.202	2024-08-13 07:11:25.866		\N
clzqvj0830086ejupc3lts502	1042	Mwasalat					2024-08-12 10:51:43.203	2024-08-13 07:11:25.867		\N
clzqvj0850088ejupx7bgkt7z	1044	Mwasalat					2024-08-12 10:51:43.205	2024-08-13 07:11:25.868		\N
clzqvj0850089ejup4ur1yxbz	1045	Mwasalat					2024-08-12 10:51:43.206	2024-08-13 07:11:25.869		\N
clzqvj0680066ejup4veeayfq	970	Mwasalat					2024-08-12 10:51:43.136	2024-08-13 07:11:25.799		\N
clzqvj087008bejupo95qishw	1047	Mwasalat					2024-08-12 10:51:43.208	2024-08-13 07:11:25.871		\N
clzqvj089008dejupymobihvc	1049	Mwasalat					2024-08-12 10:51:43.21	2024-08-13 07:11:25.873		\N
clzqvj08a008eejupi8gi4no4	1050	Mwasalat					2024-08-12 10:51:43.211	2024-08-13 07:11:25.874		\N
clzqvj08b008fejupvhg5959c	1051	Mwasalat					2024-08-12 10:51:43.211	2024-08-13 07:11:25.875		\N
clzqvj08c008gejupm09tzgpd	1052	Mwasalat					2024-08-12 10:51:43.212	2024-08-13 07:11:25.876		\N
clzqvj08d008hejupi7ya8oso	1053	Mwasalat					2024-08-12 10:51:43.213	2024-08-13 07:11:25.877		\N
clzqvj08e008iejupvx3rc1hy	1054	Mwasalat					2024-08-12 10:51:43.214	2024-08-13 07:11:25.878		\N
clzqvj08f008jejup0s7h28ba	1055	Mwasalat					2024-08-12 10:51:43.215	2024-08-13 07:11:25.878		\N
clzqvj08g008kejuphmirhgcc	1056	Mwasalat					2024-08-12 10:51:43.216	2024-08-13 07:11:25.879		\N
clzqvj08h008lejupw85yk6q3	1057	Mwasalat					2024-08-12 10:51:43.217	2024-08-13 07:11:25.88		\N
clzqvj08h008mejupqgf1tpdk	1058	Mwasalat					2024-08-12 10:51:43.218	2024-08-13 07:11:25.881		\N
clzqvj08i008nejupul6aby2u	1059	Mwasalat					2024-08-12 10:51:43.219	2024-08-13 07:11:25.882		\N
clzqvj08j008oejupx7ztr2k7	296	Salalah Port					2024-08-12 10:51:43.22	2024-08-13 07:11:25.883		\N
clzqvj08k008pejupq19xisqm	233	City Centre Qurum					2024-08-12 10:51:43.221	2024-08-13 07:11:25.884		\N
clzqvj08l008qejup1ufxg09b	234	City Centre Seeb					2024-08-12 10:51:43.222	2024-08-13 07:11:25.885		\N
clzqvj08m008rejupwod7r21z	518	City Centre Sohar					2024-08-12 10:51:43.223	2024-08-13 07:11:25.886		\N
clzqvj08n008sejupgy5koc27	520	Oman Avenue Mall					2024-08-12 10:51:43.224	2024-08-13 07:11:25.887		\N
clzqvj08o008tejup311anha0	119	Grand Hyatt					2024-08-12 10:51:43.224	2024-08-13 07:11:25.888		\N
clzqvj08p008uejup1blslxo0	189	BMW					2024-08-12 10:51:43.225	2024-08-13 07:11:25.889		\N
clzqvj08q008vejupj13g97iw	190	Crown Plaza					2024-08-12 10:51:43.226	2024-08-13 07:11:25.89		\N
clzqvj08r008wejupkrukicf2	191	Bank Sohar					2024-08-12 10:51:43.227	2024-08-13 07:11:25.891		\N
clzqvj08s008xejup7yd6ex6l	256	Sohar Fort					2024-08-12 10:51:43.228	2024-08-13 07:11:25.891		\N
clzqvj08t008yejupakvqyh0p	257	Nizwa Fort					2024-08-12 10:51:43.229	2024-08-13 07:11:25.892		\N
clzqvj08u008zejup8c8t50zm	618	Saih Rawl Camp					2024-08-12 10:51:43.23	2024-08-13 07:11:25.893		\N
clzqvj08v0090ejupjewbswhs	331	Ahli Bank					2024-08-12 10:51:43.231	2024-08-13 07:11:25.894		\N
clzqvj08w0091ejup0xh41pra	525	Bank Dhofar					2024-08-12 10:51:43.232	2024-08-13 07:11:25.895		\N
clzqvj08y0094ejupg42wf80v	128	Bank Muscat					2024-08-12 10:51:43.235	2024-08-13 07:11:25.898		\N
clzqvj08z0095ejup2pchb5fc	132	Kaldi Coffee					2024-08-12 10:51:43.236	2024-08-13 07:11:25.899		\N
clzqvj0900096ejupr0os49ng	135	Kaldi Coffee					2024-08-12 10:51:43.237	2024-08-13 07:11:25.9		\N
clzqvj0910097ejupg0bo0ljo	136	Kaldi Coffee					2024-08-12 10:51:43.238	2024-08-13 07:11:25.9		\N
clzqvj0920098ejupy6rtu7tt	139	Kaldi Coffee					2024-08-12 10:51:43.239	2024-08-13 07:11:25.901		\N
clzqvj0930099ejup09t33e8u	141	Kaldi Coffee					2024-08-12 10:51:43.239	2024-08-13 07:11:25.902		\N
clzqvj094009aejuptwifim0g	159	Kaldi Coffee					2024-08-12 10:51:43.24	2024-08-13 07:11:25.903		\N
clzqvj095009bejupcmz2qy0z	164	Kaldi Coffee					2024-08-12 10:51:43.241	2024-08-13 07:11:25.904		\N
clzqvj096009cejupd7a1gzm6	192	Kaldi Coffee					2024-08-12 10:51:43.242	2024-08-13 07:11:25.905		\N
clzqvj097009dejupzhl06987	193	Kaldi Coffee					2024-08-12 10:51:43.243	2024-08-13 07:11:25.906		\N
clzqvj098009eejup682gppaz	194	Kaldi Coffee					2024-08-12 10:51:43.244	2024-08-13 07:11:25.907		\N
clzqvj099009fejupcvayfrg1	314	Kaldi Coffee					2024-08-12 10:51:43.245	2024-08-13 07:11:25.908		\N
clzqvj09a009gejuppk6empyb	154	Royal Opera House Muscat					2024-08-12 10:51:43.246	2024-08-13 07:11:25.909		\N
clzqvj09b009hejupqaj5dth6	244	Daleel Petroleum					2024-08-12 10:51:43.247	2024-08-13 07:11:25.909		\N
clzqvj09c009iejupr96ljfb3	316	Landmark Oasis Mall					2024-08-12 10:51:43.248	2024-08-13 07:11:25.91		\N
clzqvj09d009jejupm17a2jds	544	Landmark Oasis Mall					2024-08-12 10:51:43.249	2024-08-13 07:11:25.911		\N
clzqvj09e009kejupih4zu0nv	212	Markaz-Al-Bhaja					2024-08-12 10:51:43.25	2024-08-13 07:11:25.912		\N
clzqvj09f009lejupwssfbnt3	393	Sablat Matrah					2024-08-12 10:51:43.251	2024-08-13 07:11:25.913		\N
clzqvj09g009mejupejyv2fj2	315	Mercedes					2024-08-12 10:51:43.252	2024-08-13 07:11:25.914		\N
clzqvj09h009nejup5f4gpqwf	351	Sheraton Hotel					2024-08-12 10:51:43.253	2024-08-13 07:11:25.915		\N
clzqvj09i009oejupp6nhdzpu	379	Toyota Service					2024-08-12 10:51:43.254	2024-08-13 07:11:25.916		\N
clzqvj09j009pejupot4hqhvq	377	Toyota Service					2024-08-12 10:51:43.255	2024-08-13 07:11:25.917		\N
clzqvj09k009qejupykqndk7x	376	Toyota Service					2024-08-12 10:51:43.256	2024-08-13 07:11:25.918		\N
clzqvj09l009rejuppd3tl6fw	380	Toyota Service					2024-08-12 10:51:43.257	2024-08-13 07:11:25.919		\N
clzqvj09n009tejupmfnv86z3	378	Toyota Service					2024-08-12 10:51:43.259	2024-08-13 07:11:25.92		\N
clzqvj09o009uejuppew8iz11	381	Toyota Service					2024-08-12 10:51:43.26	2024-08-13 07:11:25.921		\N
clzqvj09p009vejupauhr9why	539	LULU Al Lawami					2024-08-12 10:51:43.261	2024-08-13 07:11:25.922		\N
clzqvj09q009wejupc2zlz0dj	615	LULU Ruwi					2024-08-12 10:51:43.262	2024-08-13 07:11:25.923		\N
clzqvj09r009xejupox856gmd	538	Nujum Al Aremat Mall					2024-08-12 10:51:43.263	2024-08-13 07:11:25.924		\N
clzqvj09s009yejupbwn6kvd0	211	Muscat Grand Mall					2024-08-12 10:51:43.264	2024-08-13 07:11:25.925		\N
clzqvj09t009zejup3uj763fa	341	Ahli Bank					2024-08-12 10:51:43.265	2024-08-13 07:11:25.926		\N
clzqvj08x0092ejup7g3enxkh	303	Panorama Mall					2024-08-12 10:51:43.233	2024-10-13 14:40:45.995		cm27p0dka00xt12m61szo08w4
clzqvj09w00a2ejupec15micx	259	Fun-Zone					2024-08-12 10:51:43.268	2024-08-13 07:11:25.929		\N
clzqvj09x00a3ejupt05tboal	601	Oman LNG HAS					2024-08-12 10:51:43.269	2024-08-13 07:11:25.93		\N
clzqvj09y00a4ejupt0fuicuw	604	Oman LNG HAS					2024-08-12 10:51:43.27	2024-08-13 07:11:25.931		\N
clzqvj09z00a5ejup3v3qml5x	274	KIA Service					2024-08-12 10:51:43.271	2024-08-13 07:11:25.931		\N
clzqvj0a000a6ejup4dysrdwn	552	Bank Dhofar					2024-08-12 10:51:43.272	2024-08-13 07:11:25.932		\N
clzqvj0a000a7ejupyn2b0w3c	553	Bank Dhofar					2024-08-12 10:51:43.273	2024-08-13 07:11:25.933		\N
clzqvj0a100a8ejup79aztl7a	554	Bank Dhofar					2024-08-12 10:51:43.274	2024-08-13 07:11:25.934		\N
clzqvj0a200a9ejupbdq1scrd	555	Bank Dhofar					2024-08-12 10:51:43.275	2024-08-13 07:11:25.935		\N
clzqvj0a300aaejupyontxgol	559	Bank Dhofar					2024-08-12 10:51:43.276	2024-08-13 07:11:25.936		\N
clzqvj0a400abejup642ae94g	271	KIA Service					2024-08-12 10:51:43.277	2024-08-13 07:11:25.937		\N
clzqvj09v00a1ejupvop8ce5c	631	Omantel HQ					2024-08-12 10:51:43.267	2024-08-13 07:11:26.013		\N
clzqvj086008aejup49fkk99i	1046	Mwasalat					2024-08-12 10:51:43.207	2024-08-13 07:11:25.87		\N
clzqvj0a600adejup84ps9rgr	392	Buffalo Wild Wings					2024-08-12 10:51:43.279	2024-08-13 07:11:25.939		\N
clzqvj0a700aeejupi6rcbxuh	611	TBA Services					2024-08-12 10:51:43.279	2024-08-13 07:11:25.94		\N
clzqvj0a800afejupgsazjnxv	310	Ford Services					2024-08-12 10:51:43.28	2024-08-13 07:11:25.941		\N
clzqvj0a900agejupgqbsfzyo	612	Ford Services					2024-08-12 10:51:43.281	2024-08-13 07:11:25.942		\N
clzqvj0aa00ahejup6idhtvji	613	Lexus Services					2024-08-12 10:51:43.282	2024-08-13 07:11:25.943		\N
clzqvj0ab00aiejup1z6b24oz	542	Crown Plaza Duqm					2024-08-12 10:51:43.283	2024-08-13 07:11:25.943		\N
clzqvj0ac00ajejupgx22orrm	609	Toyota Service					2024-08-12 10:51:43.284	2024-08-13 07:11:25.944		\N
clzqvj0ad00akejupmn2oo3ys	195	Crown Plaza					2024-08-12 10:51:43.285	2024-08-13 07:11:25.945		\N
clzqvj0ae00alejup1y4g17wx	109	Kalbou Park					2024-08-12 10:51:43.286	2024-08-13 07:11:25.946		\N
clzqvj0af00amejupui02rsuc	471	AFANDINA					2024-08-12 10:51:43.287	2024-08-13 07:11:25.947		\N
clzqvj0ag00anejupcdkdfy5a	517	Caribou Coffee					2024-08-12 10:51:43.288	2024-08-13 07:11:25.948		\N
clzqvj0ag00aoejup35vb9c9a	453	Omantel					2024-08-12 10:51:43.289	2024-08-13 07:11:25.949		\N
clzqvj0ah00apejupem2h77g4	488	Carrefour					2024-08-12 10:51:43.29	2024-08-13 07:11:25.95		\N
clzqvj0aj00arejupwvv2k9x4	361	Bait Al Luban					2024-08-12 10:51:43.292	2024-08-13 07:11:25.952		\N
clzqvj0ak00asejupqf0fcy38	557	Bank Dhofar					2024-08-12 10:51:43.293	2024-08-13 07:11:25.953		\N
clzqvj0al00atejupip1x17im	360	Burger King					2024-08-12 10:51:43.294	2024-08-13 07:11:25.954		\N
clzqvj0an00avejup40lxxr5r	550	Bank Dhofar					2024-08-12 10:51:43.296	2024-08-13 07:11:25.956		\N
clzqvj0ao00awejuparrlbhs2	551	Bank Dhofar					2024-08-12 10:51:43.297	2024-08-13 07:11:25.957		\N
clzqvj0ap00axejupz4g670nb	556	Bank Dhofar					2024-08-12 10:51:43.298	2024-08-13 07:11:25.958		\N
clzqvj0aq00ayejupmt7alo7o	558	Bank Dhofar					2024-08-12 10:51:43.298	2024-08-13 07:11:25.959		\N
clzqvj0ar00azejupyjir3cr6	475	Carrefour					2024-08-12 10:51:43.299	2024-08-13 07:11:25.96		\N
clzqvj0as00b0ejupas7wvve7	489	Carrefour					2024-08-12 10:51:43.3	2024-08-13 07:11:25.96		\N
clzqvj0at00b1ejuphiwk33gg	504	Carrefour					2024-08-12 10:51:43.301	2024-08-13 07:11:25.961		\N
clzqvj0au00b2ejups4k6p4ce	505	Carrefour					2024-08-12 10:51:43.302	2024-08-13 07:11:25.962		\N
clzqvj0av00b3ejup61h7ubqx	506	Carrefour					2024-08-12 10:51:43.303	2024-08-13 07:11:25.963		\N
clzqvj0aw00b4ejupzklkqfxt	507	Carrefour					2024-08-12 10:51:43.304	2024-08-13 07:11:25.964		\N
clzqvj0ax00b5ejupu4z4x2n6	527	Carrefour					2024-08-12 10:51:43.305	2024-08-13 07:11:25.965		\N
clzqvj0ax00b6ejupacafppz1	528	Carrefour					2024-08-12 10:51:43.306	2024-08-13 07:11:25.966		\N
clzqvj0ay00b7ejupn6evkxmo	529	Carrefour					2024-08-12 10:51:43.307	2024-08-13 07:11:25.967		\N
clzqvj0az00b8ejupqkfr1jv9	530	Carrefour					2024-08-12 10:51:43.308	2024-08-13 07:11:25.968		\N
clzqvj0b000b9ejup8vhkfdfg	531	Carrefour					2024-08-12 10:51:43.309	2024-08-13 07:11:25.969		\N
clzqvj0b100baejupa5y3ae4q	622	Carrefour					2024-08-12 10:51:43.31	2024-08-13 07:11:25.97		\N
clzqvj0b200bbejup5iaatw2r	329	Toyota Service					2024-08-12 10:51:43.311	2024-08-13 07:11:25.971		\N
clzqvj0b300bcejuptwwc0oyz	382	Toyota Service					2024-08-12 10:51:43.312	2024-08-13 07:11:25.972		\N
clzqvj0b400bdejup73hxrqrk	384	Toyota Service					2024-08-12 10:51:43.313	2024-08-13 07:11:25.973		\N
clzqvj0b500beejuphgybm108	536	Crown Plaza Sohar					2024-08-12 10:51:43.314	2024-08-13 07:11:25.973		\N
clzqvj0b600bfejup0dgw3xfr	537	CPMuscat OCEC					2024-08-12 10:51:43.315	2024-08-13 07:11:25.974		\N
clzqvj0b700bgejupj9oz6i7e	515	McDonalds WiFi					2024-08-12 10:51:43.315	2024-08-13 07:11:25.975		\N
clzqvj0b900biejups9z7ttvb	561	McDonalds WiFi					2024-08-12 10:51:43.317	2024-08-13 07:11:25.977		\N
clzqvj0ba00bjejup2iqc4kc2	562	McDonalds WiFi					2024-08-12 10:51:43.318	2024-08-13 07:11:25.978		\N
clzqvj0bb00bkejupy5n2jy7w	563	McDonalds WiFi					2024-08-12 10:51:43.319	2024-08-13 07:11:25.979		\N
clzqvj0bc00blejupir9h89xi	564	McDonalds WiFi					2024-08-12 10:51:43.32	2024-08-13 07:11:25.98		\N
clzqvj0bd00bmejupmkxwtgfa	565	McDonalds WiFi					2024-08-12 10:51:43.321	2024-08-13 07:11:25.981		\N
clzqvj0be00bnejup52ni65c6	566	McDonalds WiFi					2024-08-12 10:51:43.322	2024-08-13 07:11:25.982		\N
clzqvj0bf00boejup7xw4p1d2	567	McDonalds WiFi					2024-08-12 10:51:43.323	2024-08-13 07:11:25.983		\N
clzqvj0bf00bpejupee4sbity	568	McDonalds WiFi					2024-08-12 10:51:43.324	2024-08-13 07:11:25.984		\N
clzqvj0bg00bqejup35c738ie	569	McDonalds WiFi					2024-08-12 10:51:43.325	2024-08-13 07:11:25.985		\N
clzqvj0bh00brejupgm5ss1yj	570	McDonalds WiFi					2024-08-12 10:51:43.326	2024-08-13 07:11:25.986		\N
clzqvj0bi00bsejuprr1cmpul	571	McDonalds WiFi					2024-08-12 10:51:43.327	2024-08-13 07:11:25.986		\N
clzqvj0bj00btejup6qv1kyfk	572	McDonalds WiFi					2024-08-12 10:51:43.328	2024-08-13 07:11:25.987		\N
clzqvj0bk00buejup4d9jma9v	573	McDonalds WiFi					2024-08-12 10:51:43.329	2024-08-13 07:11:25.988		\N
clzqvj0bl00bvejupo88g6zt1	574	McDonalds WiFi					2024-08-12 10:51:43.33	2024-08-13 07:11:25.989		\N
clzqvj0bm00bwejupgzxmzset	575	McDonalds WiFi					2024-08-12 10:51:43.331	2024-08-13 07:11:25.99		\N
clzqvj0bn00bxejupn9vnt2h5	576	McDonalds WiFi					2024-08-12 10:51:43.332	2024-08-13 07:11:25.991		\N
clzqvj0bo00byejupgr77ohsu	577	McDonalds WiFi					2024-08-12 10:51:43.333	2024-08-13 07:11:25.992		\N
clzqvj0bp00bzejup17mampac	578	McDonalds WiFi					2024-08-12 10:51:43.333	2024-08-13 07:11:25.993		\N
clzqvj0bq00c0ejupn9b1qtsv	579	McDonalds WiFi					2024-08-12 10:51:43.334	2024-08-13 07:11:25.994		\N
clzqvj0br00c1ejupf6tzwq5t	580	McDonalds WiFi					2024-08-12 10:51:43.335	2024-08-13 07:11:25.995		\N
clzqvj0bs00c2ejupyc9800f7	608	McDonalds WiFi					2024-08-12 10:51:43.336	2024-08-13 07:11:25.996		\N
clzqvj0bt00c3ejupuz2y4p4u	626	McDonalds WiFi					2024-08-12 10:51:43.337	2024-08-13 07:11:25.997		\N
clzqvj0bu00c4ejuppbcvykys	627	McDonalds WiFi					2024-08-12 10:51:43.338	2024-08-13 07:11:25.998		\N
clzqvj0bv00c5ejupoi5vsban	639	McDonalds WiFi					2024-08-12 10:51:43.339	2024-08-13 07:11:25.999		\N
clzqvj0bw00c6ejupo0zxpaf3	389	Muscat Airport					2024-08-12 10:51:43.34	2024-08-13 07:11:25.999		\N
clzqvj0bw00c7ejupnhgoreei	213	Salalah Airport					2024-08-12 10:51:43.341	2024-08-13 07:11:26		\N
clzqvj0bx00c8ejuphfljayel	545	Duqm Airport					2024-08-12 10:51:43.342	2024-08-13 07:11:26.001		\N
clzqvj0am00auejupicwm52ug	642	Omantel-Salalah-ITIN					2024-08-12 10:51:43.295	2024-08-13 07:11:26.014		\N
clzqvj0bz00caejup7zzz1n72	581	Oasis Mall Salalah					2024-08-12 10:51:43.344	2024-08-13 07:11:25.308		\N
clzqvj0a500acejupjcfz1hmv	610	KIA Service					2024-08-12 10:51:43.278	2024-08-13 07:11:25.938		\N
clzqvj09u00a0ejupw69y0pvm	342	Ahli Bank					2024-08-12 10:51:43.266	2024-08-13 07:11:25.927		clzs2gzq8000012m6ick7vxtw
clzqvj0460040ejup9lyv8jvp	892	Mwasalat					2024-08-12 10:51:43.062	2024-08-13 07:11:25.727		\N
clzqvj0c400cfejupn7nfuutf	650	Kaldi AL Muzan Mall					2024-08-12 10:51:43.348	2024-08-13 07:11:26.005		\N
clzqvj00s000iejup32mr8wwx	595	Ministry of Health					2024-08-12 10:51:42.94	2024-08-13 07:11:25.61		\N
clzqvj01l001cejuppx6m5js3	176	Bank Muscat City Center					2024-08-12 10:51:42.97	2024-08-13 07:11:25.638		\N
clzqvj0c500cgejupluwirwab	651	Kaldi Coffee					2024-08-12 10:51:43.349	2024-08-13 07:11:26.006		\N
clzqvj0c600chejupdo4iz2uk	652	PDO TAC Lekhwair Halliburton					2024-08-12 10:51:43.35	2024-08-13 07:11:26.007		\N
clzs33jwn00cl12m6mussytc6	22	Omantel HQ					2024-08-13 07:11:25.32	2024-08-13 07:11:25.32		\N
clzs33jwo00cm12m6q30l8ija	32	OEC					2024-08-13 07:11:25.321	2024-08-13 07:11:25.321		\N
clzs33jwp00cn12m6oe0a2si0	98	CISCO POC					2024-08-13 07:11:25.322	2024-08-13 07:11:25.322		\N
clzs33jwq00co12m6bb9bqxim	101	NFC					2024-08-13 07:11:25.323	2024-08-13 07:11:25.323		\N
clzs33jwr00cp12m6i45bb4hj	106	Al Khwair Park					2024-08-13 07:11:25.324	2024-08-13 07:11:25.324		\N
clzs33jws00cq12m6wpdg1fzm	107	Ghubra Lake Park					2024-08-13 07:11:25.325	2024-08-13 07:11:25.325		\N
clzs33jwt00cr12m67eqhl9df	108	Wadi Kabeer Park					2024-08-13 07:11:25.325	2024-08-13 07:11:25.325		\N
clzs33jwu00cs12m6ikd3broy	110	Al Makan Cafe					2024-08-13 07:11:25.326	2024-08-13 07:11:25.326		\N
clzs33jwv00ct12m6d66mt861	111	Address cafe					2024-08-13 07:11:25.327	2024-08-13 07:11:25.327		\N
clzs33jww00cu12m62axjsb0b	112	Darcy kitchen MQ					2024-08-13 07:11:25.328	2024-08-13 07:11:25.328		\N
clzs33jwx00cv12m6sdbywbc0	114	Mood Cafe MQ					2024-08-13 07:11:25.329	2024-08-13 07:11:25.329		\N
clzs33jwy00cw12m65k7pmouc	116	Toot Cafe					2024-08-13 07:11:25.33	2024-08-13 07:11:25.33		\N
clzs33jwz00cx12m6akl6y209	117	Second Cup Shati					2024-08-13 07:11:25.331	2024-08-13 07:11:25.331		\N
clzs33jwz00cy12m6rd65hkw8	118	Second Cup CCC					2024-08-13 07:11:25.332	2024-08-13 07:11:25.332		\N
clzs33jx000cz12m6ip5rcb7l	120	Tche-Tche Cafe					2024-08-13 07:11:25.333	2024-08-13 07:11:25.333		\N
clzs33jx100d012m6tcfycpya	121	Qurum CC					2024-08-13 07:11:25.334	2024-08-13 07:11:25.334		\N
clzs33jx200d112m6vcsajb5x	122	Starbucks Al Shatti					2024-08-13 07:11:25.335	2024-08-13 07:11:25.335		\N
clzs33jx300d212m6mpwun6wz	123	Starbucks MQ					2024-08-13 07:11:25.335	2024-08-13 07:11:25.335		\N
clzs33jx400d312m654rlx4m8	124	Starbucks Fortune					2024-08-13 07:11:25.336	2024-08-13 07:11:25.336		\N
clzs33jx500d412m6ky9m91qc	125	Starbucks Seeb CC					2024-08-13 07:11:25.337	2024-08-13 07:11:25.337		\N
clzs33jx600d512m60f2gbor5	127	Star Bucks Beach					2024-08-13 07:11:25.338	2024-08-13 07:11:25.338		\N
clzs33jx600d612m6eefp83xb	129	Tche Tche Cafe Wave					2024-08-13 07:11:25.339	2024-08-13 07:11:25.339		\N
clzs33jx700d712m6z7jx7kkk	130	Muscat Airport					2024-08-13 07:11:25.34	2024-08-13 07:11:25.34		\N
clzs33jx800d812m6pq5vy0ps	131	Costa Qurum CC					2024-08-13 07:11:25.341	2024-08-13 07:11:25.341		\N
clzs33jx900d912m6bjld61rw	133	Costa Seeb City Center					2024-08-13 07:11:25.342	2024-08-13 07:11:25.342		\N
clzs33jxa00da12m6yxbqqhbl	134	Costa_Bareq Shati					2024-08-13 07:11:25.342	2024-08-13 07:11:25.342		\N
clzs33jxb00db12m6sm4ex2wb	137	Costa LULU					2024-08-13 07:11:25.343	2024-08-13 07:11:25.343		\N
clzs33jxc00dc12m64ygm1fa0	138	Costa Wave					2024-08-13 07:11:25.344	2024-08-13 07:11:25.344		\N
clzs33jxd00dd12m6emenlkgf	144	Starbucks Wave					2024-08-13 07:11:25.345	2024-08-13 07:11:25.345		\N
clzs33jxe00de12m6qbkarf9s	147	Titanic Cafe					2024-08-13 07:11:25.346	2024-08-13 07:11:25.346		\N
clzqvj0280020ejup48tf9yg7	820	Mwasalat					2024-08-12 10:51:42.993	2024-08-13 07:11:25.661		\N
clzqvj02p002iejupotym0w7m	838	Mwasalat					2024-08-12 10:51:43.01	2024-08-13 07:11:25.677		\N
clzqvj03g0039ejup4rksgguy	865	Mwasalat					2024-08-12 10:51:43.036	2024-08-13 07:11:25.703		\N
clzqvj0490043ejupbxxvbxcl	895	Mwasalat					2024-08-12 10:51:43.065	2024-08-13 07:11:25.73		\N
clzqvj04q004lejuptwpd3c1c	913	Mwasalat					2024-08-12 10:51:43.082	2024-08-13 07:11:25.747		\N
clzqvj05g005cejuprk74x8md	940	Mwasalat					2024-08-12 10:51:43.108	2024-08-13 07:11:25.772		\N
clzqvj0650063ejupblfe00lb	967	Mwasalat					2024-08-12 10:51:43.133	2024-08-13 07:11:25.797		\N
clzqvj06o006nejupcnsfmk9o	987	Mwasalat					2024-08-12 10:51:43.152	2024-08-13 07:11:25.816		\N
clzqvj0080001ejupn9zzi3bz	1001	Mwasalat					2024-08-12 10:51:42.92	2024-08-13 07:11:25.829		\N
clzqvj07f007gejupwni00i9n	1016	Mwasalat					2024-08-12 10:51:43.179	2024-08-13 07:11:25.843		\N
clzqvj0840087ejup7tqkx6jt	1043	Mwasalat					2024-08-12 10:51:43.204	2024-08-13 07:11:25.867		\N
clzqvj088008cejupkzk4e5m4	1048	Mwasalat					2024-08-12 10:51:43.209	2024-08-13 07:11:25.872		\N
clzqvj08x0093ejupbqrdpum2	583	Harweel					2024-08-12 10:51:43.234	2024-08-13 07:11:25.897		\N
clzqvj09m009sejup3rf78cxg	383	Toyota Service					2024-08-12 10:51:43.258	2024-08-13 07:11:25.919		\N
clzqvj0ai00aqejuppoedjfjv	541	Crowne Plaza Salalah					2024-08-12 10:51:43.291	2024-08-13 07:11:25.951		\N
clzqvj0b800bhejupy3q3zs4b	560	McDonalds WiFi					2024-08-12 10:51:43.316	2024-08-13 07:11:25.976		\N
clzqvj0by00c9ejuph8st0hsj	375	MSE					2024-08-12 10:51:43.343	2024-08-13 07:11:26.002		\N
clzqvj0c000cbejupuv36w1p1	649	PDO Nimr Camp					2024-08-12 10:51:43.345	2024-08-13 07:11:26.003		\N
clzqvj0c100ccejupx6yc21tj	648	PDO Marmul Camp					2024-08-12 10:51:43.346	2024-08-13 07:11:26.004		\N
clzqvj0c700ciejupbb731ztd	653	PDO TAC Lekhwair IFM					2024-08-12 10:51:43.351	2024-08-13 07:11:26.008		\N
clzqvj0c800cjejuprgkmsvn1	654	PDO TAC Fahud Offsat-1					2024-08-12 10:51:43.352	2024-08-13 07:11:26.009		\N
clzqvj0c900ckejup18epgl29	655	PDO Rima Camp					2024-08-12 10:51:43.353	2024-08-13 07:11:26.01		\N
clzs33jxe00df12m6dn11wohk	148	Darcy kitchen Shatti					2024-08-13 07:11:25.347	2024-08-13 07:11:25.347		\N
clzs33jxf00dg12m6ka0zqy8n	149	ROP FERRY					2024-08-13 07:11:25.348	2024-08-13 07:11:25.348		\N
clzs33jxg00dh12m60s7cv1rv	155	Omantel  MGM Store					2024-08-13 07:11:25.349	2024-08-13 07:11:25.349		\N
clzs33jxh00di12m6si97aq0g	160	Costa November Street					2024-08-13 07:11:25.35	2024-08-13 07:11:25.35		\N
clzs33jxi00dj12m6anots26j	161	Costa MGM					2024-08-13 07:11:25.351	2024-08-13 07:11:25.351		\N
clzs33jxj00dk12m6m9tpqizm	162	Costa_Al Khoud					2024-08-13 07:11:25.352	2024-08-13 07:11:25.352		\N
clzs33jxk00dl12m6h1mvw6yt	165	Costa Al Araimi					2024-08-13 07:11:25.353	2024-08-13 07:11:25.353		\N
clzs33jxl00dm12m6t1oe2nfw	179	BANK MUSCAT HQ GUEST					2024-08-13 07:11:25.353	2024-08-13 07:11:25.353		\N
clzs33jxm00dn12m6xk4fu9nz	182	AK-1					2024-08-13 07:11:25.354	2024-08-13 07:11:25.354		\N
clzs33jxn00do12m69d70r0u5	183	AK-2					2024-08-13 07:11:25.355	2024-08-13 07:11:25.355		\N
clzs33jxo00dp12m6l8s88469	184	AK-3					2024-08-13 07:11:25.356	2024-08-13 07:11:25.356		\N
clzs33jxp00dq12m6gpu6wk11	185	AL FARDHAN					2024-08-13 07:11:25.357	2024-08-13 07:11:25.357		\N
clzs33jxq00dr12m692zjydbp	186	AK-33					2024-08-13 07:11:25.358	2024-08-13 07:11:25.358		\N
clzs33jxr00ds12m6rg4sd19j	188	Omran					2024-08-13 07:11:25.359	2024-08-13 07:11:25.359		\N
clzs33jxs00dt12m6wvttjxa9	199	Moca More					2024-08-13 07:11:25.36	2024-08-13 07:11:25.36		\N
clzs33jxt00du12m61iubr6rv	200	Coppa Cafe					2024-08-13 07:11:25.361	2024-08-13 07:11:25.361		\N
clzs33jxt00dv12m6emahjuzg	203	KIOSK AIRPORT					2024-08-13 07:11:25.362	2024-08-13 07:11:25.362		\N
clzs33jxu00dw12m612dbh7wn	206	Lulu-Darsait					2024-08-13 07:11:25.363	2024-08-13 07:11:25.363		\N
clzs33jxv00dx12m6m11g2ulo	207	Lulu Boushar - Ibhar					2024-08-13 07:11:25.364	2024-08-13 07:11:25.364		\N
clzs33jxw00dy12m6mbye09zz	210	Seeb Stadium					2024-08-13 07:11:25.365	2024-08-13 07:11:25.365		\N
clzs33jxx00dz12m69cjssjm8	225	Salalah kiosk					2024-08-13 07:11:25.366	2024-08-13 07:11:25.366		\N
clzs33jxy00e012m6ggccxuxa	226	Sultan Qaboos University Hall					2024-08-13 07:11:25.367	2024-08-13 07:11:25.367		\N
clzs33jxz00e112m6n7pqheni	235	Choclate Cafe					2024-08-13 07:11:25.368	2024-08-13 07:11:25.368		\N
clzs33jy000e212m61sc41y7c	236	Muscat-airport-new					2024-08-13 07:11:25.369	2024-08-13 07:11:25.369		\N
clzs33jy100e312m6xcgg63m4	237	Bank Muscat 1x					2024-08-13 07:11:25.37	2024-08-13 07:11:25.37		\N
clzs33jy200e412m6lr1inne5	239	MoreCafe					2024-08-13 07:11:25.37	2024-08-13 07:11:25.37		\N
clzs33jy300e512m62y0iceay	240	HSBC HQ					2024-08-13 07:11:25.371	2024-08-13 07:11:25.371		\N
clzs33jy400e612m62z6m2rda	243	HM Sultan Qaboos Award					2024-08-13 07:11:25.372	2024-08-13 07:11:25.372		\N
clzs33jy500e712m6aw5wec80	245	Cornice Cafe					2024-08-13 07:11:25.373	2024-08-13 07:11:25.373		\N
clzs33jy600e812m6nbzeufw4	246	ONTC					2024-08-13 07:11:25.374	2024-08-13 07:11:25.374		\N
clzs33jy700e912m6o9onlltt	247	Costa Coffee Ghala Heights					2024-08-13 07:11:25.375	2024-08-13 07:11:25.375		\N
clzs33jy800ea12m6bxc7xgvu	249	Symposium					2024-08-13 07:11:25.376	2024-08-13 07:11:25.376		\N
clzs33jy800eb12m6ah1jteti	250	Aamas Cafe					2024-08-13 07:11:25.377	2024-08-13 07:11:25.377		\N
clzs33jy900ec12m6830f5wkk	251	Browniz cafe					2024-08-13 07:11:25.378	2024-08-13 07:11:25.378		\N
clzs33jya00ed12m6k17s4r4b	252	HFCC					2024-08-13 07:11:25.379	2024-08-13 07:11:25.379		\N
clzs33jyb00ee12m6gk81ftos	253	SQU FOSS 2015					2024-08-13 07:11:25.38	2024-08-13 07:11:25.38		\N
clzs33jyc00ef12m649k8j8x7	254	Hormuz					2024-08-13 07:11:25.381	2024-08-13 07:11:25.381		\N
clzs33jyd00eg12m6bsng3ns4	255	second cup al hail					2024-08-13 07:11:25.382	2024-08-13 07:11:25.382		\N
clzs33jye00eh12m6vigsp1je	258	Salalah Frankincense Land Museum Location					2024-08-13 07:11:25.383	2024-08-13 07:11:25.383		\N
clzs33jyf00ei12m6wj2wpndg	260	omantel155					2024-08-13 07:11:25.384	2024-08-13 07:11:25.384		\N
clzs33jyg00ej12m6z2zul8r3	261	training test					2024-08-13 07:11:25.385	2024-08-13 07:11:25.385		\N
clzs33jyh00ek12m6c0zpjr3z	262	Al_Bustan					2024-08-13 07:11:25.386	2024-08-13 07:11:25.386		\N
clzs33jyi00el12m6xikbyo2f	263	Bariq Al Shati Ibhar					2024-08-13 07:11:25.386	2024-08-13 07:11:25.386		\N
clzs33jyj00em12m6q6ipz4ke	264	Sabco Center Ibhar					2024-08-13 07:11:25.387	2024-08-13 07:11:25.387		\N
clzs33jyk00en12m6942nnhtj	265	Al Bustan Palace					2024-08-13 07:11:25.388	2024-08-13 07:11:25.388		\N
clzs33jyl00eo12m6815nyr5i	266	UM-Hakeem-School					2024-08-13 07:11:25.389	2024-08-13 07:11:25.389		\N
clzs33jym00ep12m6pepgam8t	267	Al Sukariya Cafe Ibhar					2024-08-13 07:11:25.39	2024-08-13 07:11:25.39		\N
clzs33jyn00eq12m61fifp04h	268	Al-Hajeer-Village					2024-08-13 07:11:25.391	2024-08-13 07:11:25.391		\N
clzs33jyn00er12m6xdpdoocp	269	E oman Comex					2024-08-13 07:11:25.392	2024-08-13 07:11:25.392		\N
clzs33jyo00es12m6gheh522z	270	Barka-Mall					2024-08-13 07:11:25.393	2024-08-13 07:11:25.393		\N
clzs33jyp00et12m612wyhoo9	272	Sur Stadium					2024-08-13 07:11:25.394	2024-08-13 07:11:25.394		\N
clzs33jyq00eu12m6n59veqps	275	Nizwa Grand Mall					2024-08-13 07:11:25.395	2024-08-13 07:11:25.395		\N
clzs33jyr00ev12m6jw09uwoy	276	Sas for Entreprenuership					2024-08-13 07:11:25.396	2024-08-13 07:11:25.396		\N
clzs33jys00ew12m65xjsuwfy	277	Festival Camp Salalah					2024-08-13 07:11:25.396	2024-08-13 07:11:25.396		\N
clzs33jyt00ex12m6ncjxgfw1	278	Kiosk And Grill					2024-08-13 07:11:25.397	2024-08-13 07:11:25.397		\N
clzs33jyu00ey12m6vauovxii	279	Old Garash Restaurant					2024-08-13 07:11:25.398	2024-08-13 07:11:25.398		\N
clzs33jyv00ez12m6a9uzmfie	280	Al Sham Palace					2024-08-13 07:11:25.399	2024-08-13 07:11:25.399		\N
clzs33jyw00f012m6gsogaesq	281	Maestro-Cafe					2024-08-13 07:11:25.4	2024-08-13 07:11:25.4		\N
clzs33jyx00f112m6axy6xyo0	282	New Garash					2024-08-13 07:11:25.401	2024-08-13 07:11:25.401		\N
clzs33jyx00f212m6rsh0ifag	283	Vinisia Cafe					2024-08-13 07:11:25.402	2024-08-13 07:11:25.402		\N
clzs33jyy00f312m6un089t07	284	Sport Cafe					2024-08-13 07:11:25.403	2024-08-13 07:11:25.403		\N
clzs33jyz00f412m6l7dew7oj	285	ArabVilla Restaurant					2024-08-13 07:11:25.404	2024-08-13 07:11:25.404		\N
clzs33jz000f512m6ehz7nk9g	286	Al Masa Mall					2024-08-13 07:11:25.405	2024-08-13 07:11:25.405		\N
clzs33jz100f612m60ojmn6p0	287	Costa Al Khoud					2024-08-13 07:11:25.406	2024-08-13 07:11:25.406		\N
clzs33jz200f712m60vyfzvxx	288	traveller oasis					2024-08-13 07:11:25.406	2024-08-13 07:11:25.406		\N
clzs33jz300f812m6co8ifrqe	289	Advertising Testing					2024-08-13 07:11:25.407	2024-08-13 07:11:25.407		\N
clzs33jz400f912m6kyu9epka	290	Love Street Free Ibhar					2024-08-13 07:11:25.408	2024-08-13 07:11:25.408		\N
clzs33jz500fa12m6ea40iz7r	291	Al-Khoud Street					2024-08-13 07:11:25.409	2024-08-13 07:11:25.409		\N
clzs33jz600fb12m6yuirin8k	292	Beirut Cafe Free Ibhar					2024-08-13 07:11:25.41	2024-08-13 07:11:25.41		\N
clzs33jz700fc12m6jx13lsce	293	Jawar-Al-Shatti Free Ibhar					2024-08-13 07:11:25.411	2024-08-13 07:11:25.411		\N
clzs33jz700fd12m6datifsku	294	Oscar Cafe Free Ibhar					2024-08-13 07:11:25.412	2024-08-13 07:11:25.412		\N
clzs33jz800fe12m6uaouypdj	295	Oasis House					2024-08-13 07:11:25.413	2024-08-13 07:11:25.413		\N
clzs33jz900ff12m6xh4s7mlp	297	SAS-48 Hotel Crowne Plaza Sohar					2024-08-13 07:11:25.414	2024-08-13 07:11:25.414		\N
clzs33jza00fg12m6nn2khgz6	298	KOM 5					2024-08-13 07:11:25.415	2024-08-13 07:11:25.415		\N
clzs33jzb00fh12m6lj6ir1ge	299	Civil Aviation Club					2024-08-13 07:11:25.416	2024-08-13 07:11:25.416		\N
clzs33jzc00fi12m6o3wxvz0r	300	PDO					2024-08-13 07:11:25.416	2024-08-13 07:11:25.416		\N
clzs33jzd00fj12m6xmhlqt54	304	Friendi Shop					2024-08-13 07:11:25.417	2024-08-13 07:11:25.417		\N
clzs33jze00fk12m606sbocfr	305	Baith Al Maha					2024-08-13 07:11:25.418	2024-08-13 07:11:25.418		\N
clzs33jzf00fl12m61e33yu35	306	Shatti  Cinema					2024-08-13 07:11:25.419	2024-08-13 07:11:25.419		\N
clzs33jzg00fm12m6d1rqkv6t	307	Shiraz-Cafe					2024-08-13 07:11:25.42	2024-08-13 07:11:25.42		\N
clzs33jzg00fn12m65z8mjju7	311	Rakan-Cafe					2024-08-13 07:11:25.421	2024-08-13 07:11:25.421		\N
clzs33jzh00fo12m6rnhbz354	312	Barka Grand Center					2024-08-13 07:11:25.422	2024-08-13 07:11:25.422		\N
clzs33jzi00fp12m6dyfkqtx5	313	Country Club					2024-08-13 07:11:25.423	2024-08-13 07:11:25.423		\N
clzs33jzj00fq12m6pcycp73p	317	Panorama Mall City Cinema					2024-08-13 07:11:25.424	2024-08-13 07:11:25.424		\N
clzs33jzk00fr12m6paf7avma	318	Al-Madina Logistic					2024-08-13 07:11:25.425	2024-08-13 07:11:25.425		\N
clzs33jzl00fs12m6kp7w313a	320	Bank Muscat Mabela					2024-08-13 07:11:25.425	2024-08-13 07:11:25.425		\N
clzs33jzm00ft12m6oxyebm69	321	Red Bull Event					2024-08-13 07:11:25.426	2024-08-13 07:11:25.426		\N
clzs33jzn00fu12m6wutky7qt	322	Costa walk Mall					2024-08-13 07:11:25.427	2024-08-13 07:11:25.427		\N
clzs33jzo00fv12m6xh5d8kqs	324	China Mall Barka					2024-08-13 07:11:25.428	2024-08-13 07:11:25.428		\N
clzs33jzp00fw12m69exqljlv	325	Wave Golf Club					2024-08-13 07:11:25.429	2024-08-13 07:11:25.429		\N
clzs33jzp00fx12m6ok4h76lb	326	Sun Country Cafe					2024-08-13 07:11:25.43	2024-08-13 07:11:25.43		\N
clzs33jzq00fy12m6nucdsowz	327	OMAN TECH AWARDS					2024-08-13 07:11:25.431	2024-08-13 07:11:25.431		\N
clzs33jzr00fz12m6ugpg2ebl	328	SGRF					2024-08-13 07:11:25.432	2024-08-13 07:11:25.432		\N
clzs33jzs00g012m6ufz4pkix	330	ROH ADMIN					2024-08-13 07:11:25.433	2024-08-13 07:11:25.433		\N
clzs33jzt00g112m6495wc42l	333	Tanfeedh					2024-08-13 07:11:25.434	2024-08-13 07:11:25.434		\N
clzs33jzu00g212m6xd2x4ogi	335	MOS TANFEEDH					2024-08-13 07:11:25.434	2024-08-13 07:11:25.434		\N
clzs33jzv00g312m68p0yv990	337	DRAGON MART BARKHA					2024-08-13 07:11:25.435	2024-08-13 07:11:25.435		\N
clzs33jzw00g412m6970uvw4z	338	Oman Oil					2024-08-13 07:11:25.436	2024-08-13 07:11:25.436		\N
clzs33jzx00g512m6frcfgh0s	340	NBO Golf Event					2024-08-13 07:11:25.437	2024-08-13 07:11:25.437		\N
clzs33jzy00g612m67o03fmfz	343	KIMS HOSPITAL RUWI					2024-08-13 07:11:25.438	2024-08-13 07:11:25.438		\N
clzs33jzy00g712m6ebajfg19	344	Hotel Desert Night Camp					2024-08-13 07:11:25.439	2024-08-13 07:11:25.439		\N
clzs33jzz00g812m68t9seuxn	345	Red Bull Event Muttrah Port					2024-08-13 07:11:25.44	2024-08-13 07:11:25.44		\N
clzs33k0000g912m604w98ud1	347	Red Bull Event-Public					2024-08-13 07:11:25.441	2024-08-13 07:11:25.441		\N
clzs33k0100ga12m6lg948bkc	348	Moorish Cafe					2024-08-13 07:11:25.442	2024-08-13 07:11:25.442		\N
clzs33k0200gb12m6mwz3h8ax	349	Wattayah Stadium					2024-08-13 07:11:25.443	2024-08-13 07:11:25.443		\N
clzs33k0300gc12m6mbmnxc3i	350	Al Mouj					2024-08-13 07:11:25.443	2024-08-13 07:11:25.443		\N
clzs33k0400gd12m6twqre7x8	352	Mars Hypermarket Al-khoud					2024-08-13 07:11:25.444	2024-08-13 07:11:25.444		\N
clzs33k0500ge12m6yic67ujt	353	Lulu Darsait					2024-08-13 07:11:25.445	2024-08-13 07:11:25.445		\N
clzs33k0600gf12m6tvtzdj6o	354	Lulu Bousher					2024-08-13 07:11:25.446	2024-08-13 07:11:25.446		\N
clzs33k0700gg12m6llu15lyy	355	Hotel Shangrila					2024-08-13 07:11:25.447	2024-08-13 07:11:25.447		\N
clzs33k0800gh12m6ld0r799d	356	National Museum					2024-08-13 07:11:25.448	2024-08-13 07:11:25.448		\N
clzs33k0900gi12m6m3w1t9vs	357	Grand Millennium OSHRM					2024-08-13 07:11:25.449	2024-08-13 07:11:25.449		\N
clzs33k0900gj12m69qwkykhv	358	Airport Kiosk					2024-08-13 07:11:25.45	2024-08-13 07:11:25.45		\N
clzs33k0a00gk12m6fghoodmd	359	Deli Cafe Mawallaha					2024-08-13 07:11:25.451	2024-08-13 07:11:25.451		\N
clzs33k0b00gl12m6rhbqp37e	362	Texas Chicken Al-Khuwair					2024-08-13 07:11:25.452	2024-08-13 07:11:25.452		\N
clzs33k0c00gm12m6p1fz3d5r	363	Deli Cafe Mina Al Fahal					2024-08-13 07:11:25.453	2024-08-13 07:11:25.453		\N
clzs33k0d00gn12m6ljq6auaz	364	Marina Bandar					2024-08-13 07:11:25.454	2024-08-13 07:11:25.454		\N
clzs33k0e00go12m6dv5rldk8	365	Omantel ICT Event Hotel Grand Hyatt					2024-08-13 07:11:25.454	2024-08-13 07:11:25.454		\N
clzs33k0f00gp12m6om9ctw8t	366	NBO-Golf-Event					2024-08-13 07:11:25.455	2024-08-13 07:11:25.455		\N
clzs33k0g00gq12m6b9m7lisn	367	MOE					2024-08-13 07:11:25.456	2024-08-13 07:11:25.456		\N
clzs33k0h00gr12m6c2aaaaok	368	Omantel Matrah Event					2024-08-13 07:11:25.457	2024-08-13 07:11:25.457		\N
clzs33k0i00gs12m63yq56sxo	369	Arbal Event					2024-08-13 07:11:25.458	2024-08-13 07:11:25.458		\N
clzs33k0j00gt12m68p5dqg46	370	al mazaar					2024-08-13 07:11:25.459	2024-08-13 07:11:25.459		\N
clzs33k0j00gu12m6j25realm	371	e.oman PACA ITA Event					2024-08-13 07:11:25.46	2024-08-13 07:11:25.46		\N
clzs33k0k00gv12m6aqwd2osh	373	Automatic Restaurant Al-Khuwair					2024-08-13 07:11:25.461	2024-08-13 07:11:25.461		\N
clzs33k0n00gy12m6dgoifsjs	386	New Muscat Airport_EVI-1					2024-08-13 07:11:25.463	2024-08-13 07:11:25.463		\N
clzs33k0o00gz12m6pljb333j	387	New Muscat Airport_EVI-2					2024-08-13 07:11:25.464	2024-08-13 07:11:25.464		\N
clzs33k0p00h012m6cjyy1hbg	388	New Muscat Airport_EVI-3					2024-08-13 07:11:25.465	2024-08-13 07:11:25.465		\N
clzs33k0q00h112m6ngttqb2c	394	Automatic Restaurant Gobrah					2024-08-13 07:11:25.466	2024-08-13 07:11:25.466		\N
clzs33k0r00h212m6y2j03nyq	395	Automatic Restaurant Seeb					2024-08-13 07:11:25.467	2024-08-13 07:11:25.467		\N
clzs33k0s00h312m6ohhzzfxd	396	Khasab Castle Fort					2024-08-13 07:11:25.468	2024-08-13 07:11:25.468		\N
clzs33k0s00h412m6jq6orf73	397	Bait Al Noman Castle					2024-08-13 07:11:25.469	2024-08-13 07:11:25.469		\N
clzs33k0t00h512m65awzzdsq	398	Nakhal Fort					2024-08-13 07:11:25.47	2024-08-13 07:11:25.47		\N
clzs33k0u00h612m6edfyzxw3	399	Jabreen Castle					2024-08-13 07:11:25.471	2024-08-13 07:11:25.471		\N
clzs33k0v00h712m6xz2l8462	400	Al Hillah Castle					2024-08-13 07:11:25.472	2024-08-13 07:11:25.472		\N
clzs33k0w00h812m6s8g41aqo	401	Bariq Al Shati qurum					2024-08-13 07:11:25.472	2024-08-13 07:11:25.472		\N
clzs33k0x00h912m6sffp4g9i	402	Oman club Al Khwair					2024-08-13 07:11:25.473	2024-08-13 07:11:25.473		\N
clzs33k0y00ha12m6nfj94cpq	403	Oasis House shatti					2024-08-13 07:11:25.474	2024-08-13 07:11:25.474		\N
clzs33k0z00hb12m695ydmmza	404	Sabco Qurum					2024-08-13 07:11:25.475	2024-08-13 07:11:25.475		\N
clzs33k1000hc12m6rw18hq64	405	Al Masa Mall Qurum					2024-08-13 07:11:25.476	2024-08-13 07:11:25.476		\N
clzs33k1000hd12m6ubxzk4a2	406	Al Baladna Cafe					2024-08-13 07:11:25.477	2024-08-13 07:11:25.477		\N
clzs33k1100he12m6of65iexh	407	AL Fishwai Resturant					2024-08-13 07:11:25.478	2024-08-13 07:11:25.478		\N
clzs33k1200hf12m6nzmcf2mf	408	Tche Tche Cafe wave					2024-08-13 07:11:25.479	2024-08-13 07:11:25.479		\N
clzs33k1300hg12m6ulgaaonn	409	Jawharat Al-Shati					2024-08-13 07:11:25.48	2024-08-13 07:11:25.48		\N
clzs33k1400hh12m6jul4xlgp	410	Beirot Cafe qurum					2024-08-13 07:11:25.481	2024-08-13 07:11:25.481		\N
clzs33k1500hi12m6xffbl4r6	411	Panorama Cafe					2024-08-13 07:11:25.481	2024-08-13 07:11:25.481		\N
clzs33k1600hj12m6n3vv41p2	412	Al Barza Cafe					2024-08-13 07:11:25.482	2024-08-13 07:11:25.482		\N
clzs33k1700hk12m6axcbg01u	413	Al Mukhtar Restaurant					2024-08-13 07:11:25.483	2024-08-13 07:11:25.483		\N
clzs33k1800hl12m6844ixlxw	414	AL Dar Cafe					2024-08-13 07:11:25.484	2024-08-13 07:11:25.484		\N
clzs33k1900hm12m6nv9nuspi	415	Fun Zone					2024-08-13 07:11:25.485	2024-08-13 07:11:25.485		\N
clzs33k1a00hn12m6zs2sjvee	416	Baith AL maha					2024-08-13 07:11:25.486	2024-08-13 07:11:25.486		\N
clzs33k1a00ho12m6aekvfoy4	417	Rawasco					2024-08-13 07:11:25.487	2024-08-13 07:11:25.487		\N
clzs33k1b00hp12m6nn006688	418	Turkey restaurant					2024-08-13 07:11:25.488	2024-08-13 07:11:25.488		\N
clzs33k1c00hq12m6e715ides	419	Istanbul Restaurant					2024-08-13 07:11:25.489	2024-08-13 07:11:25.489		\N
clzs33k1d00hr12m62v5pgjyk	422	Dar Al Sada					2024-08-13 07:11:25.49	2024-08-13 07:11:25.49		\N
clzs33k1e00hs12m6t6vt8f9l	423	Oscars					2024-08-13 07:11:25.49	2024-08-13 07:11:25.49		\N
clzs33k1f00ht12m6yc9s3zx4	424	Shiraz Qafe					2024-08-13 07:11:25.491	2024-08-13 07:11:25.491		\N
clzs33k1g00hu12m6htgylj2s	426	Markaz Al Bahja					2024-08-13 07:11:25.492	2024-08-13 07:11:25.492		\N
clzs33k1h00hv12m6rdt87ozg	427	AL Shukriya					2024-08-13 07:11:25.493	2024-08-13 07:11:25.493		\N
clzs33k1i00hw12m62yc8pqc1	428	Qurum Park 802.1x					2024-08-13 07:11:25.494	2024-08-13 07:11:25.494		\N
clzs33k1j00hx12m68dsj3tgn	429	Amerat Park					2024-08-13 07:11:25.495	2024-08-13 07:11:25.495		\N
clzs33k1j00hy12m6iws86to5	430	Wadi Kabeer Park					2024-08-13 07:11:25.496	2024-08-13 07:11:25.496		\N
clzs33k1k00hz12m6cxblckbn	431	Kalbouh Park					2024-08-13 07:11:25.497	2024-08-13 07:11:25.497		\N
clzs33k1l00i012m60o8dwt8c	432	Riyam Park					2024-08-13 07:11:25.498	2024-08-13 07:11:25.498		\N
clzs33k1m00i112m6pxjnddcb	433	Al Khwair Park					2024-08-13 07:11:25.499	2024-08-13 07:11:25.499		\N
clzs33k1n00i212m62r4tfx26	434	Naseem Park					2024-08-13 07:11:25.5	2024-08-13 07:11:25.5		\N
clzs33k1o00i312m64d2jkgld	435	Royal Opera					2024-08-13 07:11:25.501	2024-08-13 07:11:25.501		\N
clzs33k1p00i412m6c5cjxh0p	436	Al khoudh Street					2024-08-13 07:11:25.501	2024-08-13 07:11:25.501		\N
clzs33k1q00i512m6fulc2to4	437	Lulu Baousher					2024-08-13 07:11:25.502	2024-08-13 07:11:25.502		\N
clzs33k1r00i612m6en8gkwc4	438	Lulu Darsait					2024-08-13 07:11:25.503	2024-08-13 07:11:25.503		\N
clzs33k1s00i712m6y3shb6cw	439	Muscat Grand Mall					2024-08-13 07:11:25.504	2024-08-13 07:11:25.504		\N
clzs33k1t00i812m6jd1halhi	443	Love street					2024-08-13 07:11:25.505	2024-08-13 07:11:25.505		\N
clzs33k1t00i912m6qgdgwh7v	444	Qurum City Center					2024-08-13 07:11:25.506	2024-08-13 07:11:25.506		\N
clzs33k1u00ia12m66ufl4f6k	445	Muscat  City Center					2024-08-13 07:11:25.507	2024-08-13 07:11:25.507		\N
clzs33k1v00ib12m65c4ujb3o	447	AL Muruj Cafe					2024-08-13 07:11:25.508	2024-08-13 07:11:25.508		\N
clzs33k1w00ic12m6wepx3vqf	448	Ghobra_park					2024-08-13 07:11:25.509	2024-08-13 07:11:25.509		\N
clzs33k1x00id12m6jlf4k2vb	451	Omantel Al Khoud					2024-08-13 07:11:25.51	2024-08-13 07:11:25.51		\N
clzs33k1y00ie12m648q6138p	452	Omantel SQU					2024-08-13 07:11:25.51	2024-08-13 07:11:25.51		\N
clzs33k1z00if12m6aa5ekfj0	454	Omantel QCC					2024-08-13 07:11:25.511	2024-08-13 07:11:25.511		\N
clzs33k2000ig12m6l2e1qace	455	Omantel Zakher					2024-08-13 07:11:25.512	2024-08-13 07:11:25.512		\N
clzs33k2100ih12m6f1p2yu1g	456	Omantel Al Qurum					2024-08-13 07:11:25.513	2024-08-13 07:11:25.513		\N
clzs33k2200ii12m6jlozcdub	457	Seeb_Stadium					2024-08-13 07:11:25.514	2024-08-13 07:11:25.514		\N
clzs33k2300ij12m6wdprws29	458	Rakan Cafe					2024-08-13 07:11:25.515	2024-08-13 07:11:25.515		\N
clzs33k2400ik12m63ykk4dlv	459	Sun Country Cafe					2024-08-13 07:11:25.516	2024-08-13 07:11:25.516		\N
clzs33k2400il12m6sc8h6yps	460	Oman Bowling Club					2024-08-13 07:11:25.517	2024-08-13 07:11:25.517		\N
clzs33k2500im12m6yv81pmwq	463	Symposium-SQU					2024-08-13 07:11:25.518	2024-08-13 07:11:25.518		\N
clzs33k2600in12m6wwi78nc6	465	Browniz cafe					2024-08-13 07:11:25.519	2024-08-13 07:11:25.519		\N
clzs33k2700io12m68940t8lv	466	SQU FOSS 2015					2024-08-13 07:11:25.52	2024-08-13 07:11:25.52		\N
clzs33k2800ip12m6glcco7ej	467	Sur Stadium					2024-08-13 07:11:25.52	2024-08-13 07:11:25.52		\N
clzs33k2900iq12m6d46i9y6a	468	Mauryas Restaurant					2024-08-13 07:11:25.521	2024-08-13 07:11:25.521		\N
clzs33k2a00ir12m6rrfqryzh	469	Al Mouj Promenade					2024-08-13 07:11:25.522	2024-08-13 07:11:25.522		\N
clzs33k2b00is12m6olg2hcjf	470	Spar Supermarket Al-khuwair					2024-08-13 07:11:25.523	2024-08-13 07:11:25.523		\N
clzs33k2c00it12m6dty0a1gw	472	Spar Supermarket Ruwi-MBD					2024-08-13 07:11:25.524	2024-08-13 07:11:25.524		\N
clzs33k2d00iu12m6iu2rriu2	473	Saada Sport Complex Salalah Oman Handball Event					2024-08-13 07:11:25.525	2024-08-13 07:11:25.525		\N
clzs33k2d00iv12m645pyjsyu	474	Atina Land Salalah					2024-08-13 07:11:25.526	2024-08-13 07:11:25.526		\N
clzs33k2e00iw12m6nsh074kc	476	Al Baleed Restaurant					2024-08-13 07:11:25.527	2024-08-13 07:11:25.527		\N
clzs33k2f00ix12m6p36zj148	477	Blad Sur Castle					2024-08-13 07:11:25.528	2024-08-13 07:11:25.528		\N
clzs33k2g00iy12m6wo9dbl5l	478	Mutrah Fort					2024-08-13 07:11:25.529	2024-08-13 07:11:25.529		\N
clzs33k2h00iz12m659vepq75	479	Quriyat Castle					2024-08-13 07:11:25.529	2024-08-13 07:11:25.529		\N
clzs33k2i00j012m68u95us00	480	Bahla Fort					2024-08-13 07:11:25.53	2024-08-13 07:11:25.53		\N
clzs33k2j00j112m61ez2lor2	481	AlAija Castle					2024-08-13 07:11:25.531	2024-08-13 07:11:25.531		\N
clzs33k2k00j212m6ndeu6cgs	482	RMS Ruwi					2024-08-13 07:11:25.532	2024-08-13 07:11:25.532		\N
clzs33k2l00j312m6y16t3hwl	483	Emax					2024-08-13 07:11:25.533	2024-08-13 07:11:25.533		\N
clzs33k2l00j412m6pw00yse9	484	Dominos Barka					2024-08-13 07:11:25.534	2024-08-13 07:11:25.534		\N
clzs33k2m00j512m64h7vcn8b	485	MAM Camp					2024-08-13 07:11:25.535	2024-08-13 07:11:25.535		\N
clzs33k2n00j612m6dgu67ur5	486	Shafa Camp					2024-08-13 07:11:25.536	2024-08-13 07:11:25.536		\N
clzs33k2o00j712m6e0sxye47	487	Mahut Camp					2024-08-13 07:11:25.537	2024-08-13 07:11:25.537		\N
clzs33k2p00j812m6bs2v0g55	490	Travel Oasis					2024-08-13 07:11:25.537	2024-08-13 07:11:25.537		\N
clzs33k2q00j912m6522ris90	491	Global Village					2024-08-13 07:11:25.538	2024-08-13 07:11:25.538		\N
clzs33k2r00ja12m61xszczsk	492	Festival Camp					2024-08-13 07:11:25.539	2024-08-13 07:11:25.539		\N
clzs33k2s00jb12m6ampcw3bz	493	Central Market					2024-08-13 07:11:25.54	2024-08-13 07:11:25.54		\N
clzs33k2t00jc12m6xm2xvid4	494	Kiosk  and  Grill Slalalah					2024-08-13 07:11:25.541	2024-08-13 07:11:25.541		\N
clzs33k2t00jd12m632y35yt7	495	Gharash Restaurant Slalah					2024-08-13 07:11:25.542	2024-08-13 07:11:25.542		\N
clzs33k2u00je12m6e8yevk27	496	Al-Sham-Palace					2024-08-13 07:11:25.543	2024-08-13 07:11:25.543		\N
clzs33k2v00jf12m6l6x4zkcp	497	Maestro-Cafe					2024-08-13 07:11:25.544	2024-08-13 07:11:25.544		\N
clzs33k2w00jg12m6bogpy6v8	498	New-Garash					2024-08-13 07:11:25.545	2024-08-13 07:11:25.545		\N
clzs33k2x00jh12m6kwe7bmou	499	Vinisia-Cafe					2024-08-13 07:11:25.545	2024-08-13 07:11:25.545		\N
clzs33k2y00ji12m6zyt4pgu4	500	Sport Cafe					2024-08-13 07:11:25.546	2024-08-13 07:11:25.546		\N
clzs33k2z00jj12m6mzlnvjkk	501	ArabVilla Restaurant					2024-08-13 07:11:25.547	2024-08-13 07:11:25.547		\N
clzs33k3000jk12m6csxgrc6p	502	Reem-Al-Jajeera					2024-08-13 07:11:25.548	2024-08-13 07:11:25.548		\N
clzs33k3100jl12m63spk4r6s	503	Cornice Cafe					2024-08-13 07:11:25.549	2024-08-13 07:11:25.549		\N
clzs33k3100jm12m6uovz8v12	508	China Mall Sohar					2024-08-13 07:11:25.55	2024-08-13 07:11:25.55		\N
clzs33k3200jn12m6bxaa2coz	509	ICT Summit					2024-08-13 07:11:25.551	2024-08-13 07:11:25.551		\N
clzs33k3300jo12m6jrp1zdk3	510	Muscat City Center					2024-08-13 07:11:25.552	2024-08-13 07:11:25.552		\N
clzs33k3400jp12m6ryvrkpc2	511	Qurum City Center					2024-08-13 07:11:25.553	2024-08-13 07:11:25.553		\N
clzs33k3500jq12m657wvac4j	512	Amerat Cricket Club					2024-08-13 07:11:25.554	2024-08-13 07:11:25.554		\N
clzs33k3600jr12m60c8l4qve	514	Caribou Coffee Bariq Al Shatti					2024-08-13 07:11:25.554	2024-08-13 07:11:25.554		\N
clzs33k3700js12m6o8b85unp	516	ALARIMI Mall					2024-08-13 07:11:25.555	2024-08-13 07:11:25.555		\N
clzs33k3800jt12m6kgt317qf	519	Sombrero Cafe					2024-08-13 07:11:25.556	2024-08-13 07:11:25.556		\N
clzs33k3900ju12m6be4ks67q	521	Oman Golf Event					2024-08-13 07:11:25.557	2024-08-13 07:11:25.557		\N
clzs33k3a00jv12m6s8emzx5c	522	OTTC					2024-08-13 07:11:25.558	2024-08-13 07:11:25.558		\N
clzs33k3a00jw12m6is46al3b	523	Muscat Mall					2024-08-13 07:11:25.559	2024-08-13 07:11:25.559		\N
clzs33k3b00jx12m6g9tqvy3g	524	Oman Aquarium					2024-08-13 07:11:25.56	2024-08-13 07:11:25.56		\N
clzs33k3c00jy12m6snjc33mr	526	Cafe Vergnano					2024-08-13 07:11:25.561	2024-08-13 07:11:25.561		\N
clzs33k3d00jz12m6c3744noo	532	BGP					2024-08-13 07:11:25.562	2024-08-13 07:11:25.562		\N
clzs33k3e00k012m6prrp2ahl	533	BGP					2024-08-13 07:11:25.562	2024-08-13 07:11:25.562		\N
clzs33k3f00k112m6ni3z7v0y	534	Arjeela Cafe					2024-08-13 07:11:25.563	2024-08-13 07:11:25.563		\N
clzs33k3g00k212m6xkxw0hwk	535	Oman Aviation PACA					2024-08-13 07:11:25.564	2024-08-13 07:11:25.564		\N
clzs33k3h00k312m6p6qq3gfs	540	Omantel Tennis Event					2024-08-13 07:11:25.565	2024-08-13 07:11:25.565		\N
clzs33k3i00k412m6lk7q5kki	543	INTERCONTINENTAL MUSCAT					2024-08-13 07:11:25.566	2024-08-13 07:11:25.566		\N
clzs33k3j00k512m6znvlav50	546	Hotel Hoiliday Inn Muscat					2024-08-13 07:11:25.567	2024-08-13 07:11:25.567		\N
clzs33k3k00k612m6gtdvmb28	547	Amare Cafe					2024-08-13 07:11:25.568	2024-08-13 07:11:25.568		\N
clzs33k3k00k712m6m59t8xto	548	NIssan service					2024-08-13 07:11:25.569	2024-08-13 07:11:25.569		\N
clzs33k3l00k812m6l1vrvhst	549	Caribou Coffe alMouj					2024-08-13 07:11:25.57	2024-08-13 07:11:25.57		\N
clzs33k3m00k912m6bx7wvld9	582	PDO staff					2024-08-13 07:11:25.571	2024-08-13 07:11:25.571		\N
clzs33k3n00ka12m66tpro71a	602	Aryaas Al-Khuwair					2024-08-13 07:11:25.572	2024-08-13 07:11:25.572		\N
clzs33k3o00kb12m6s445dk7h	605	MOH-Field-Hospital					2024-08-13 07:11:25.573	2024-08-13 07:11:25.573		\N
clzs33k3p00kc12m6mk8ep00d	614	Al Noman Mall Barka					2024-08-13 07:11:25.573	2024-08-13 07:11:25.573		\N
clzs33k3q00kd12m6r4sl5hmv	616	Hail Square Guest					2024-08-13 07:11:25.574	2024-08-13 07:11:25.574		\N
clzs33k3r00ke12m69u5ih7sd	617	Hail Square Tenant					2024-08-13 07:11:25.575	2024-08-13 07:11:25.575		\N
clzs33k3s00kf12m6cs8c9lgr	619	PDO-SRL-Staff					2024-08-13 07:11:25.576	2024-08-13 07:11:25.576		\N
clzs33k3t00kg12m6oflellky	624	Oman Cricket Amarat					2024-08-13 07:11:25.577	2024-08-13 07:11:25.577		\N
clzs33k3u00kh12m6dkzkesfi	632	PDO Energy Development Oman					2024-08-13 07:11:25.578	2024-08-13 07:11:25.578		\N
clzs33k3v00ki12m6f1sijzlu	633	PDO Energy Development Oman					2024-08-13 07:11:25.579	2024-08-13 07:11:25.579		\N
clzs33k3w00kj12m6qfnbfpzb	635	Omantel TRA					2024-08-13 07:11:25.58	2024-08-13 07:11:25.58		\N
clzs33k3x00kk12m61mfyfgv6	636	AMAD Public WiFi					2024-08-13 07:11:25.581	2024-08-13 07:11:25.581		\N
clzs33k3x00kl12m6qi498mbb	637	Muscat EAT					2024-08-13 07:11:25.582	2024-08-13 07:11:25.582		\N
clzs33k3y00km12m63d900bnj	640	Jumeirah Muscat Bay					2024-08-13 07:11:25.583	2024-08-13 07:11:25.583		\N
clzs33k3z00kn12m6rvbwogqf	645	Al Ansab					2024-08-13 07:11:25.584	2024-08-13 07:11:25.584		\N
clzs33k4000ko12m60nifz1o5	657	Gala					2024-08-13 07:11:25.585	2024-08-13 07:11:25.585		\N
clzs33k4100kp12m6nujizw7f	660	Bhaja					2024-08-13 07:11:25.586	2024-08-13 07:11:25.586		\N
clzs33k4200kq12m6hgarbwfg	699	Gold Test					2024-08-13 07:11:25.587	2024-08-13 07:11:25.587		\N
clzs33k4300kr12m61psh1bhw	700	Bariq-Al-Shati Socifi					2024-08-13 07:11:25.587	2024-08-13 07:11:25.587		\N
clzs33k4400ks12m6bn6j5rha	701	Sabco center Socifi					2024-08-13 07:11:25.588	2024-08-13 07:11:25.588		\N
clzs33k4500kt12m6kdu9wne4	702	Lulu Darsait Socifi					2024-08-13 07:11:25.589	2024-08-13 07:11:25.589		\N
clzs33k4600ku12m6j7pkcnvp	703	Lulu Bousher Socifi					2024-08-13 07:11:25.59	2024-08-13 07:11:25.59		\N
clzs33k4700kv12m6b4hxwxoh	704	Royal Hospital					2024-08-13 07:11:25.591	2024-08-13 07:11:25.591		\N
clzs33k4800kw12m6u0dwk6r7	705	Al Mouj					2024-08-13 07:11:25.592	2024-08-13 07:11:25.592		\N
clzs33k4800kx12m67i3a07yu	800	Mwasalat Testing VLAN for Omantel					2024-08-13 07:11:25.593	2024-08-13 07:11:25.593		\N
clzs33k4900ky12m6km8htv8p	2001	Saih Rawl PDO					2024-08-13 07:11:25.594	2024-08-13 07:11:25.594		\N
clzs33kfu00xg12m6bc9oqbbm	656	PDO Fahud Camp					2024-08-13 07:11:26.011	2024-08-13 07:11:26.011		\N
clzs33kfv00xh12m6ikml8y87	658	PDO Lekhwair Camp					2024-08-13 07:11:26.011	2024-08-13 07:11:26.011		\N
clzs33kfw00xi12m6ms5zab5v	659	PDO Yabil Camp					2024-08-13 07:11:26.012	2024-08-13 07:11:26.012		\N
clzs33kfz00xl12m6ntpee1in	643	Omantel-Salalah-Awqad-Park					2024-08-13 07:11:26.015	2024-08-13 07:11:26.015		\N
clzs33kg000xm12m6gbsge4v8	661	PDO Qran Alam Camp					2024-08-13 07:11:26.016	2024-08-13 07:11:26.016		\N
clzs33kg100xn12m6h435w8hc	662	Omantel ITIN Park New					2024-08-13 07:11:26.017	2024-08-13 07:11:26.017		\N
clzs33kg200xo12m6frqklu8g	663	Omantel Hafa Beach					2024-08-13 07:11:26.018	2024-08-13 07:11:26.018		\N
clzs33kg200xp12m642gidwlz	644	Omantel Saada Festival					2024-08-13 07:11:26.019	2024-08-13 07:11:26.019		\N
clzs3kkh300xq12m6qch1ixl9	646	PDO Saih Rawl Staff Al Mouj					2024-08-13 07:24:39.208	2024-08-13 07:25:43.681		clzs3ly8000xr12m68d9n2no9
clzs33k0l00gw12m6fumiah0g	374	Al Mouj Marina Area					2024-08-13 07:11:25.462	2024-11-28 07:50:45.515		cm410madn0000mxmxdqftnn52
clzs33k0m00gx12m6dm5ket3n	385	Al Mouj Walk Mall					2024-08-13 07:11:25.463	2024-11-28 07:50:45.515		cm410madn0000mxmxdqftnn52
clzqvj010000rejupe74rx9zd	600	Ministry of Health					2024-08-12 10:51:42.949	2024-12-10 06:10:51.785		cm4i2c1l50004119wdglyod5u
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
1cd8b7e6-f370-48f5-9d4e-dbed11253b63	fd87de6f4da0a46e4dcdd2898642e0e5cbb4677f98b0cc52f4280a99525743a5	2024-08-12 14:44:23.96237+04	20240807104440_init	\N	\N	2024-08-12 14:44:23.946029+04	1
24f8650d-7f60-41a5-ac1f-4c60fe0887e8	221118ab61f4b982ba4ffe986a08edefdc73af4b80cdbb29b83c0b61894cbd74	2024-08-12 14:44:23.968998+04	20240807104529_plans	\N	\N	2024-08-12 14:44:23.962936+04	1
ee93a0c3-4e71-4aec-aa75-860b16e0b68f	2ff580ee11d4d320e4faed5bb354c1c53aa6fb378e049975dbb6c6137459047c	2024-11-24 16:26:36.016612+04	20240818090927_session_updated	\N	\N	2024-11-24 16:26:35.857267+04	1
\.


--
-- Name: Passport Passport_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Passport"
    ADD CONSTRAINT "Passport_pkey" PRIMARY KEY (id);


--
-- Name: Plan Plan_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Plan"
    ADD CONSTRAINT "Plan_pkey" PRIMARY KEY (id);


--
-- Name: Session Session_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Session"
    ADD CONSTRAINT "Session_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: Vlan Vlan_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vlan"
    ADD CONSTRAINT "Vlan_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Plan_planId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Plan_planId_key" ON public."Plan" USING btree ("planId");


--
-- Name: Session_sessionId_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Session_sessionId_key" ON public."Session" USING btree ("sessionId");


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: Vlan_vlan_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "Vlan_vlan_key" ON public."Vlan" USING btree (vlan);


--
-- Name: Plan Plan_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Plan"
    ADD CONSTRAINT "Plan_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Vlan Vlan_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Vlan"
    ADD CONSTRAINT "Vlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

