const QUESTIONS = [
    {
        "id":  1,
        "question":  "What is the legal distinction between a sole proprietorship and its owner?",
        "options":  [
                        "They are separate legal entities",
                        "The business is a separate taxable entity but not a separate legal entity",
                        "They are legally indistinguishable",
                        "They are separate legal entities but share tax liability"
                    ],
        "correct":  "C",
        "explanation":  "In a sole proprietorship, the business and owner are legally indistinguishable, meaning the owner is personally liable for debts.",
        "footnoteId":  "1"
    },
    {
        "id":  2,
        "question":  "Best Bike Co. is owned entirely by Alex. She has complete control over all business decisions and reports profits on her personal tax return. What type of entity is Best Bike Co.?",
        "options":  [
                        "Partnership",
                        "Sole proprietorship",
                        "Limited liability company",
                        "Corporation"
                    ],
        "correct":  "B",
        "explanation":  "A sole proprietorship is owned and managed by a single individual, with profits reported on the owner’s personal return.",
        "footnoteId":  "2"
    },
    {
        "id":  3,
        "question":  "Which of the following is required to form a sole proprietorship?",
        "options":  [
                        "Filing articles of organization with the state",
                        "Filing a certificate of incorporation with the secretary of state",
                        "Registering with the IRS before starting business",
                        "Nothing other than beginning to operate the business"
                    ],
        "correct":  "D",
        "explanation":  "A sole proprietorship exists the moment a person begins operating a business, with no formal filing requirements.",
        "footnoteId":  "3"
    },
    {
        "id":  4,
        "question":  "In a sole proprietorship, if the business is sued for breach of contract, the owner’s:",
        "options":  [
                        "Personal assets are protected by limited liability",
                        "Liability is capped at the amount invested in the business",
                        "Personal assets may be used to satisfy the judgment",
                        "Liability depends on whether the owner acted in good faith"
                    ],
        "correct":  "C",
        "explanation":  "Sole proprietors are personally responsible for all debts and liabilities, putting personal assets at risk.",
        "footnoteId":  "4"
    },
    {
        "id":  5,
        "question":  "Which of the following statements about licenses and permits for sole proprietorships is TRUE?",
        "options":  [
                        "They are not necessary because the business is unincorporated",
                        "They are required by some states but never by local governments",
                        "They are distinct from entity formation and may be required to operate legally",
                        "They are optional unless the business earns more than $10,000 annually"
                    ],
        "correct":  "C",
        "explanation":  "Licensing and permitting requirements are separate from entity formation and may be mandated by state, county, or city law.",
        "footnoteId":  "5"
    },
    {
        "id":  6,
        "question":  "Which of the following is always required for an agency relationship to exist?",
        "options":  [
                        "A written contract between the parties",
                        "Mutual consent that the agent will act on the principal’s behalf and subject to their control",
                        "Payment of consideration to the agent",
                        "Filing with the secretary of state"
                    ],
        "correct":  "B",
        "explanation":  "Agency requires mutual consent, that the agent acts on the principal’s behalf, and that the agent is subject to the principal’s control.",
        "footnoteId":  "6"
    },
    {
        "id":  7,
        "question":  "Which of the following scenarios is most likely to create an agency relationship?",
        "options":  [
                        "You tell someone to negotiate a contract for you, and they agree to do so",
                        "You give your friend advice on how to bargain with a car dealership for a car you’re interested in buying",
                        "A cashier at a store sells you a bicycle in the ordinary course of their employment",
                        "You loan your neighbor your lawnmower, and they agree to cut your lawn while using it"
                    ],
        "correct":  "A",
        "explanation":  "An agency relationship arises when one person consents to act on behalf of another and under their control, as with hiring a negotiator.",
        "footnoteId":  "7"
    },
    {
        "id":  8,
        "question":  "Which element distinguishes actual authority from apparent authority?",
        "options":  [
                        "The agent’s belief about the principal’s intent",
                        "The third party’s reasonable belief based on the principal’s manifestations",
                        "The principal’s subjective desire to control the agent",
                        "The scope of the agent’s job title"
                    ],
        "correct":  "B",
        "explanation":  "Apparent authority exists when a third party reasonably believes the agent has authority due to the principal’s manifestations.",
        "footnoteId":  "8"
    },
    {
        "id":  9,
        "question":  "Which of the following is NOT an example of implied actual authority?",
        "options":  [
                        "An employee ordering office supplies necessary for their job",
                        "A store manager hiring seasonal workers without explicit permission but as part of regular operations",
                        "A real estate agent signing a purchase agreement without express authorization when urgent circumstances require it",
                        "An agent independently deciding to sell the principal’s property at half price for personal gain"
                    ],
        "correct":  "D",
        "explanation":  "Implied actual authority allows actions reasonably necessary to carry out express authority, not actions serving personal interests.",
        "footnoteId":  "9"
    },
    {
        "id":  10,
        "question":  "A principal tells a supplier that her assistant “handles all purchasing decisions.” The assistant orders $50,000 of equipment. Later, the principal claims the assistant lacked actual authority. What is the likely result?",
        "options":  [
                        "The order is binding under apparent authority",
                        "The order is binding only if there was written authorization",
                        "The order is binding only if the assistant had prior purchasing experience",
                        "The order is not binding because the assistant lacked actual authority"
                    ],
        "correct":  "A",
        "explanation":  "The principal’s statement to the supplier created a reasonable belief in apparent authority.",
        "footnoteId":  "10"
    },
    {
        "id":  11,
        "question":  "Which of the following best describes ratification?",
        "options":  [
                        "A principal’s advance consent to acts the agent may perform",
                        "A principal’s express or implied approval of an act already performed on their behalf",
                        "A court’s declaration that an agency relationship exists",
                        "An agent’s agreement to expand their duties"
                    ],
        "correct":  "B",
        "explanation":  "Ratification occurs when a principal affirms a previously unauthorized act, making it binding.",
        "footnoteId":  "11"
    },
    {
        "id":  12,
        "question":  "Ratification requires that:",
        "options":  [
                        "The principal, with knowledge of all material facts, affirms, the act and had capacity to authorize it at the time of the original act",
                        "The agent expressly intended to bind the principal when acting, even if the principal was undisclosed",
                        "The principal accepts the benefits of the transaction, regardless of whether they knew all the material facts",
                        "The third party justifiably relies on the agent’s apparent authority at the time of the transaction"
                    ],
        "correct":  "A",
        "explanation":  "Ratification is only valid if the principal had knowledge of all material facts and legal capacity to authorize the act at the time.",
        "footnoteId":  "12"
    },
    {
        "id":  13,
        "question":  "A restaurant owner allows her manager to negotiate contracts with suppliers but never allows equipment purchases. If the manager buys a new oven and the supplier reasonably believes the manager had such authority, what applies?",
        "options":  [
                        "No authority of any kind applies",
                        "Apparent authority applies, binding the principal",
                        "Only actual authority applies",
                        "Ratification applies automatically"
                    ],
        "correct":  "B",
        "explanation":  "Apparent authority binds the principal when a third party reasonably believes the agent has authority due to the principal’s conduct.",
        "footnoteId":  "13"
    },
    {
        "id":  14,
        "question":  "Which of the following is an example of express actual authority?",
        "options":  [
                        "A written employment agreement granting an agent power to sign contracts",
                        "An agent ordering supplies because it’s necessary for their job",
                        "A principal accepting benefits from an agent’s unauthorized contract",
                        "A third party assuming an agent has power because of job title"
                    ],
        "correct":  "A",
        "explanation":  "Express actual authority is specifically granted, often in writing or orally, by the principal to the agent.",
        "footnoteId":  "14"
    },
    {
        "id":  15,
        "question":  "Which of the following is NOT a requirement for apparent authority?",
        "options":  [
                        "A manifestation by the principal to the third party",
                        "A reasonable belief by the third party",
                        "An agreement between the principal and agent",
                        "A causal connection between the manifestation and the belief"
                    ],
        "correct":  "C",
        "explanation":  "Apparent authority focuses on the principal’s manifestations to the third party, not the principal-agent agreement.",
        "footnoteId":  "15"
    },
    {
        "id":  16,
        "question":  "Which of the following is not a fiduciary duty owed by an agent to a principal?",
        "options":  [
                        "Duty of loyalty",
                        "Duty of care",
                        "Duty of disclosure",
                        "Duty of indemnification"
                    ],
        "correct":  "D",
        "explanation":  "Indemnification is a principal’s duty to the agent, not a fiduciary duty of the agent to the principal.",
        "footnoteId":  "16"
    },
    {
        "id":  17,
        "question":  "An agent secretly accepts a payment from a supplier for choosing that supplier over others. Which fiduciary duty has the agent breached?",
        "options":  [
                        "Duty of care",
                        "Duty of loyalty",
                        "Duty to obey instructions",
                        "Duty of disclosure"
                    ],
        "correct":  "B",
        "explanation":  "Accepting secret benefits from a third party creates a conflict of interest and violates the duty of loyalty.",
        "footnoteId":  "17"
    },
    {
        "id":  18,
        "question":  "Which of the following best describes the agent’s duty of care?",
        "options":  [
                        "Acting solely for the benefit of the principal in matters connected to the agency",
                        "Exercising the care, competence, and diligence normally exercised by agents in similar circumstances",
                        "Obeying the principal’s instructions as given",
                        "Disclosing all relevant information to the principal"
                    ],
        "correct":  "B",
        "explanation":  "The duty of care requires agents to act with the care, competence, and diligence typical for the role.",
        "footnoteId":  "18"
    },
    {
        "id":  19,
        "question":  "An agent negotiates a deal within her authority but fails to inform the principal about an important contractual deadline. This is most likely a breach of:",
        "options":  [
                        "Duty of loyalty",
                        "Duty of care",
                        "Duty of disclosure",
                        "Duty to indemnify"
                    ],
        "correct":  "C",
        "explanation":  "Agents must disclose to principals all facts relevant to matters within the scope of the agency relationship.",
        "footnoteId":  "19"
    },
    {
        "id":  20,
        "question":  "Samantha is a talent agent for a well-known musician, Alex. As part of her role, Samantha receives information about Alex’s upcoming album, including unreleased song lyrics and the planned release date. Without Alex’s permission, Samantha tells a journalist friend about the release date in exchange for favorable coverage of another one of her clients. The journalist publishes the information, leading Alex to lose a lucrative announcement deal with a major streaming service. Which duty did Samantha most likely breach?",
        "options":  [
                        "She breached the duty of loyalty by competing with the principal’s interests",
                        "She breached the duty of care by negligently disclosing information",
                        "She breached the duty of confidentiality by using the principal’s information for her own purposes",
                        "She breached the duty to obey lawful instructions by failing to follow the principal’s directives"
                    ],
        "correct":  "C",
        "explanation":  "An agent has a duty  not to use or disclose the principal’s confidential information  for the agent’s own purposes or for the benefit of a third party without the principal’s consent.",
        "footnoteId":  "20"
    },
    {
        "id":  21,
        "question":  "Which of the following is a duty owed by a principal to an agent?",
        "options":  [
                        "Duty of loyalty",
                        "Duty to provide information",
                        "Duty to act reasonably to provide compensation and reimbursement",
                        "Duty to act in the agent’s sole interest"
                    ],
        "correct":  "C",
        "explanation":  "Principals must reasonably compensate agents and reimburse them for authorized expenses.",
        "footnoteId":  "21"
    },
    {
        "id":  22,
        "question":  "A principal agrees to indemnify an agent for expenses, but refuses to pay for losses caused when the agent acted outside the scope of their authority. Is this permissible?",
        "options":  [
                        "Yes, because indemnification applies only to acts within the scope of authority",
                        "Yes, because agents can recover only for intentional acts",
                        "No, because indemnification always applies",
                        "No, because the principal had consented to the agency relationship"
                    ],
        "correct":  "A",
        "explanation":  "A principal’s duty to indemnify typically applies only to acts within the agent’s actual authority.",
        "footnoteId":  "22"
    },
    {
        "id":  23,
        "question":  "A principal authorizes an agent to negotiate a deal, but the agent signs a contract with terms the principal expressly forbade. Who is liable on the contract?",
        "options":  [
                        "Only the principal",
                        "Only the agent",
                        "Both the principal and agent",
                        "Neither, unless ratification occurs"
                    ],
        "correct":  "B",
        "explanation":  "If the agent acts without authority and contrary to instructions, the principal is not bound, and the agent is liable.",
        "footnoteId":  "23"
    },
    {
        "id":  24,
        "question":  "If an agent acts within actual authority and signs a contract on behalf of a disclosed principal, who is liable to the third party?",
        "options":  [
                        "Only the principal",
                        "Only the agent",
                        "Both principal and agent jointly",
                        "Neither principal nor agent"
                    ],
        "correct":  "A",
        "explanation":  "For disclosed principals, the principal is bound on authorized contracts, and the agent is not liable.",
        "footnoteId":  "24"
    },
    {
        "id":  25,
        "question":  "An agent signs a contract without authority, but the principal later learns of it and accepts the benefits. What is the effect?",
        "options":  [
                        "The contract is void",
                        "The contract is binding through ratification",
                        "The contract is binding only on the agent",
                        "The contract is binding only if the third party agrees in writing"
                    ],
        "correct":  "B",
        "explanation":  "Ratification makes the contract binding as if the agent had authority from the start.",
        "footnoteId":  "25"
    },
    {
        "id":  26,
        "question":  "Under the doctrine of respondeat superior, a principal is most likely liable for an agent’s tort when:",
        "options":  [
                        "The tort was committed within the scope of employment",
                        "The tort was intentional, regardless of scope",
                        "The principal expressly authorized the tort",
                        "The agent was an independent contractor"
                    ],
        "correct":  "A",
        "explanation":  "Respondeat superior imposes vicarious liability on the principal for torts committed by an employee within the scope of employment.",
        "footnoteId":  "26"
    },
    {
        "id":  27,
        "question":  "Which factor is least relevant in determining whether an agent’s act is within the scope of employment?",
        "options":  [
                        "Whether the act was of the kind the agent was employed to perform",
                        "Whether the act occurred substantially within authorized time and space limits",
                        "Whether the act was motivated at least in part by serving the principal",
                        "Whether the agent believed the act was morally justified"
                    ],
        "correct":  "D",
        "explanation":  "Moral justification is not a factor; the focus is on the nature, time, place, and purpose of the act.",
        "footnoteId":  "27"
    },
    {
        "id":  28,
        "question":  "A delivery driver deviates slightly from his route to get coffee and negligently injures a pedestrian. Which is most accurate?",
        "options":  [
                        "The principal is likely liable under respondeat superior because the detour was minor",
                        "The principal is not liable because the driver deviated from his route",
                        "The principal is liable only if the driver had apparent authority",
                        "The principal is not liable because coffee is a personal errand"
                    ],
        "correct":  "A",
        "explanation":  "Minor deviations (detours",
        "footnoteId":  "28"
    },
    {
        "id":  29,
        "question":  "Which of the following is generally true about an agent’s personal liability for their own torts?",
        "options":  [
                        "Agents are liable only if acting outside the scope of employment",
                        "Agents are always liable for their own torts, regardless of scope",
                        "Agents are liable only if the principal directs the tort",
                        "Agents are never liable if the principal is also liable"
                    ],
        "correct":  "B",
        "explanation":  "Agents are personally liable for their own torts, even when the principal is vicariously liable.",
        "footnoteId":  "29"
    },
    {
        "id":  30,
        "question":  "When is a principal generally not liable for the torts of an independent contractor?",
        "options":  [
                        "When the tort was committed within the contracted work",
                        "When the work involved inherently dangerous activities",
                        "When the principal retained control over the manner of performance",
                        "When the work is non-delegable by law"
                    ],
        "correct":  "A",
        "explanation":  "Principals are generally not liable for independent contractors’ torts unless an exception (dangerous work, retained control, non-delegable duty",
        "footnoteId":  "30"
    },
    {
        "id":  31,
        "question":  "A principal is disclosed when:",
        "options":  [
                        "The third party knows the agent is acting for a principal but not the principal’s identity",
                        "The third party has no knowledge of a principal",
                        "The third party knows the agent is acting for a principal and knows the principal’s identity",
                        "The agent expressly refuses to name the principal"
                    ],
        "correct":  "C",
        "explanation":  "A disclosed principal is one whose existence and identity are known to the third party.",
        "footnoteId":  "31"
    },
    {
        "id":  32,
        "question":  "If an agent acts within authority for an undisclosed principal, who is liable on the contract?",
        "options":  [
                        "Only the agent",
                        "Only the principal",
                        "Both the agent and principal",
                        "Neither"
                    ],
        "correct":  "A",
        "explanation":  "For undisclosed principals, the agent is bound because they are the known party to the contract.",
        "footnoteId":  "32"
    },
    {
        "id":  33,
        "question":  "A partially disclosed principal (or unidentified principal) is one where:",
        "options":  [
                        "The third party knows of the principal’s existence but not identity",
                        "The third party knows neither existence nor identity",
                        "The third party knows the principal’s identity but not existence",
                        "The agent hides the principal intentionally"
                    ],
        "correct":  "A",
        "explanation":  "An unidentified principal means the third party knows there is a principal but not who it is.",
        "footnoteId":  "33"
    },
    {
        "id":  34,
        "question":  "Which statement about an undisclosed principal is correct?",
        "options":  [
                        "The principal cannot enforce the contract against the third party",
                        "The agent is never liable to the third party",
                        "The principal can enforce the contract as long as the agent acted with authority",
                        "The principal can only enforce if the agent had apparent authority"
                    ],
        "correct":  "C",
        "explanation":  "An undisclosed principal can enforce an authorized contract even though the third party did not know of the principal.",
        "footnoteId":  "34"
    },
    {
        "id":  35,
        "question":  "An agent acting for an undisclosed principal signs a contract. The third party later discovers the principal’s identity. What happens to the third party’s rights?",
        "options":  [
                        "They can hold only the principal liable",
                        "They can hold only the agent liable",
                        "They may hold either the principal or the agent liable",
                        "They must rescind the contract"
                    ],
        "correct":  "A",
        "explanation":  "For an undisclosed principal, the agent is initially liable because the third party believes they are contracting solely with the agent. However, once the principal’s identity is discovered the third party could hold the principal liable if the agent acted with actual authority, as the principal is the true party to the contract.",
        "footnoteId":  "35"
    },
    {
        "id":  36,
        "question":  "Which of the following events will automatically terminate an agency relationship?",
        "options":  [
                        "A disagreement between principal and agent",
                        "The principal’s revocation of authority",
                        "The death of either the principal or the agent",
                        "The agent’s failure to meet a sales target"
                    ],
        "correct":  "C",
        "explanation":  "Death of either party automatically terminates the agency relationship.",
        "footnoteId":  "36"
    },
    {
        "id":  37,
        "question":  "Which of the following best describes termination by mutual agreement?",
        "options":  [
                        "Either party may terminate at will without notice",
                        "Both principal and agent agree to end the relationship, ending authority immediately",
                        "The principal must provide a written notice",
                        "It only occurs upon contract breach"
                    ],
        "correct":  "B",
        "explanation":  "An agency may end whenever both parties agree to terminate, with authority ending at that moment.",
        "footnoteId":  "37"
    },
    {
        "id":  38,
        "question":  "Which of the following is most likely a termination by operation of law?",
        "options":  [
                        "A principal decides they no longer need the agent’s services",
                        "A court appoints a guardian for a principal who has lost capacity",
                        "A principal sends an email ending the agent’s authority",
                        "The agent refuses to perform certain duties"
                    ],
        "correct":  "B",
        "explanation":  "Loss of capacity and related legal events automatically terminate the agency by operation of law.",
        "footnoteId":  "38"
    },
    {
        "id":  39,
        "question":  "Which of the following statements is true regarding notice of termination?",
        "options":  [
                        "Third parties must always be notified in writing",
                        "No notice is required if the agency relationship ends by operation of law",
                        "Notice is required only for disclosed principals",
                        "Agents are required to notify all prior customers themselves"
                    ],
        "correct":  "B",
        "explanation":  "If termination occurs by operation of law (e.g., death",
        "footnoteId":  "39"
    },
    {
        "id":  40,
        "question":  "Which of the following is NOT a recognized way an agency can end?",
        "options":  [
                        "Mutual consent",
                        "Completion of the agreed-upon purpose",
                        "Expiration of a stated term",
                        "Continued performance without the principal’s consent"
                    ],
        "correct":  "D",
        "explanation":  "Continued performance without the principal’s consent is unauthorized, not a form of valid termination.",
        "footnoteId":  "40"
    },
    {
        "id":  41,
        "question":  "An agent’s apparent authority ends when:",
        "options":  [
                        "The principal notifies the agent of termination",
                        "The principal notifies third parties who have dealt with the agent",
                        "The agent stops working for the principal",
                        "The agent returns all property to the principal"
                    ],
        "correct":  "B",
        "explanation":  "Apparent authority persists until third parties who have relied on it receive notice of termination from the principal.",
        "footnoteId":  "41"
    },
    {
        "id":  42,
        "question":  "If a principal terminates an agent but fails to give notice to third parties who have previously dealt with the agent, which risk remains?",
        "options":  [
                        "The agent regains actual authority",
                        "The agent gains implied authority to wind up affairs",
                        "The agent retains apparent authority with respect to those third parties",
                        "The principal cannot terminate the relationship without cause"
                    ],
        "correct":  "C",
        "explanation":  "Without notice, apparent authority can persist, binding the principal to the agent’s acts.",
        "footnoteId":  "42"
    },
    {
        "id":  43,
        "question":  "Which of the following is most accurate about agency relationships?",
        "options":  [
                        "They require a written agreement for enforceability",
                        "They require consideration by both parties",
                        "They require state registration to be valid",
                        "They may be created even without the intent to form an agency relationship"
                    ],
        "correct":  "D",
        "explanation":  "An agency can exist regardless of the parties’ subjective intent, as long as the legal elements are satisfied.",
        "footnoteId":  "43"
    },
    {
        "id":  44,
        "question":  "If an agency relationship is created for a fixed term but the principal revokes authority before the term ends, the agency relationship:",
        "options":  [
                        "Ends, but the principal may be liable for breach of contract",
                        "Continues until the term expires",
                        "Can only end by mutual agreement",
                        "Continues if the agent disagrees with termination"
                    ],
        "correct":  "A",
        "explanation":  "(A principal can revoke authority at any time, but early revocation may breach the agency agreement.",
        "footnoteId":  "44"
    },
    {
        "id":  45,
        "question":  "Which of the following is true about agency authority after termination?",
        "options":  [
                        "Actual authority ends immediately upon termination, but apparent authority may continue until third parties receive notice",
                        "Both actual and apparent authority end immediately",
                        "Apparent authority continues indefinitely regardless of notice",
                        "Actual authority continues until expressly revoked in writing"
                    ],
        "correct":  "A",
        "explanation":  "Actual authority ends upon termination, but apparent authority persists until third parties are notified.",
        "footnoteId":  "45"
    },
    {
        "id":  46,
        "question":  "Sara, owner of CycleWorks, authorizes her purchasing manager, Tom, to buy bike parts as her agent. Tom accepts a $10,000 bribe from GearCorp to purchase defective chains, hiding the defect from Sara. When Sara discovers the defect and the bribe, she sues to rescind the contract, but GearCorp argues that Tom’s knowledge of the defect is imputed to CycleWorks. What is the best outcome for CycleWorks’ recission claim?",
        "options":  [
                        "Rescission is unavailable because Tom’s knowledge is always imputed to CycleWorks",
                        "Rescission is available only if Tom returns the bribe to CycleWorks first",
                        "Rescission is unavailable because the adverse-interest exception does not apply in agency law",
                        "Rescission is available because the adverse-interest exception prevents imputing Tom’s knowledge, as GearCorp participated in the bribe"
                    ],
        "correct":  "D",
        "explanation":  "Recission is available because Tom’s knowledge of the defect is not imputed to CycleWorks under the adverse-interest exception, as his acceptance of a bribe from GearCorp breached his duty of loyalty.",
        "footnoteId":  "46"
    },
    {
        "id":  47,
        "question":  "D, an undisclosed principal, hires A as a purchasing agent to buy a machine for up to $100,000. A signs a contract with Seller for $120,000, without revealing D’s existence. D refuses to perform, claiming A exceeded their instructions. What result?",
        "options":  [
                        "D is not bound because A exceeded actual authority",
                        "D is bound because A’s act was within the scope of actual authority, despite violating D’s instructions",
                        "D is not bound unless Seller can prove apparent authority",
                        "D is bound only if A had express written authority"
                    ],
        "correct":  "B",
        "explanation":  "As to third parties, an undisclosed principal is bound by acts within the usual or ordinary scope of such transactions even if the agent violates undisclosed instructions.",
        "footnoteId":  "47"
    },
    {
        "id":  48,
        "question":  "A, without authority, signs a contract on behalf of P. P dies before learning of the contract; P’s executor then “ratifies” to obtain the goods at the favorable price. Is the ratification effective?",
        "options":  [
                        "Yes, because ratification can be done by successors",
                        "Yes, because ratification relates back to the time of the act",
                        "No, because the principal must exist and have capacity at ratification",
                        "No, because the third party must consent to any ratification after death"
                    ],
        "correct":  "C",
        "explanation":  "Ratification requires a living principal with capacity at the time of ratification; death terminates the power to ratify.",
        "footnoteId":  "48"
    },
    {
        "id":  49,
        "question":  "P fires A for cause on Monday and emails A that all authority is terminated. P does not notify Vendor X, who has repeatedly dealt with A. On Wednesday, A orders inventory from X in P’s name; X has no knowledge of the firing. Binding effect?",
        "options":  [
                        "Not binding—actual authority ended Monday",
                        "Not binding—apparent authority ends automatically upon firing",
                        "Binding—apparent authority persists as to prior counterparties until they receive notice",
                        "Binding only if A also had implied authority"
                    ],
        "correct":  "C",
        "explanation":  "Apparent authority lingers with those who have previously relied on it until the principal gives them notice of termination.",
        "footnoteId":  "49"
    },
    {
        "id":  50,
        "question":  "P authorizes A “to run the warehouse and hire any necessary assistants.” A hires S as a loader. Acting negligently during a delivery within assigned hours, S injures a bystander. Which is most accurate regarding P’s tort liability?",
        "options":  [
                        "P is not liable because S is A’s employee, not P’s",
                        "P is liable vicariously if S is a properly appointed subagent acting within the scope of employment",
                        "P is liable only if P expressly approved S by name",
                        "P is never liable for a subagent’s torts"
                    ],
        "correct":  "B",
        "explanation":  "When an agent has authority to appoint subagents, the subagent becomes the principal’s agent; respondeat superior can attach if acting within scope.",
        "footnoteId":  "50"
    },
    {
        "id":  51,
        "question":  "Broker B secretly represents both Seller and Buyer in the same transaction without either’s informed consent, steering the deal to a buyer who promises B a bonus. After closing, Seller learns of B’s dual role and seeks remedies. Which is most accurate?",
        "options":  [
                        "Seller has no remedy because the sale closed",
                        "Seller may rescind or seek disgorgement/forfeiture of B’s compensation for breach of loyalty",
                        "Seller’s sole remedy is damages equal to the bonus",
                        "Seller must ratify because the price was fair"
                    ],
        "correct":  "B",
        "explanation":  "Undisclosed dual agency breaches the duty of loyalty; the transaction is  voidable  and the agent faces forfeiture/disgorgement.",
        "footnoteId":  "51"
    },
    {
        "id":  52,
        "question":  "For months, P hears that A has been holding himself out as “VP, P Corp.” at trade shows. P never corrects the misimpression and does not contact attendees, though P knows A has no such title. T, relying on that status, contracts with A. P denies liability. Best analysis?",
        "options":  [
                        "P is not liable absent actual authority",
                        "P is liable under apparent authority because A said he was a VP",
                        "P is liable under agency by estoppel due to P’s failure to correct a known misimpression causing T’s justifiable reliance",
                        "P is not liable because titles cannot create authority"
                    ],
        "correct":  "C",
        "explanation":  "A principal who knowingly allows a false belief and fails to correct it may be estopped to deny liability when a third party reasonably relies.",
        "footnoteId":  "52"
    },
    {
        "id":  53,
        "question":  "Truck driver A, employed by P, makes a 20-mile detour to visit a friend during a delivery (a frolic). While driving directly back to resume the delivery, A negligently causes an accident. Is P vicariously liable?",
        "options":  [
                        "Yes, because once A resumed the employer’s business, liability reattaches Yes, because any personal errand is within scope",
                        "No, because any deviation is a frolic that bars liability",
                        "Yes, because any personal errand is within scope",
                        "No, because returning from a frolic is still a frolic until arrival at the warehouse"
                    ],
        "correct":  "A",
        "explanation":  "A frolic ends when the employee returns to the employer’s business; accidents during the return may fall within the scope of employment.",
        "footnoteId":  "53"
    },
    {
        "id":  54,
        "question":  "Lila, a purchasing agent for TechCorp, signs a contract “Lila Smith, Agent” to buy $50,000 in computer parts from SupplierCo, stating she represents a company but not naming TechCorp. SupplierCo delivers the parts, but neither Lila nor TechCorp pays. SupplierCo sues upon identifying TechCorp as the principal. Who is liable?",
        "options":  [
                        "Only TechCorp, because Lila signed as an agent for a company",
                        "Only Lila, because SupplierCo initially knew only her identity",
                        "Both TechCorp and Lila, because TechCorp was an unidentified principal",
                        "Neither, because the contract is unenforceable without a named principal"
                    ],
        "correct":  "C",
        "explanation":  "Unless the agent and the third-party agree otherwise, an agent is liable for a contract entered into on behalf of an unidentified principal.",
        "footnoteId":  "54"
    },
    {
        "id":  55,
        "question":  "Ella, a sales agent for TechTrend, accesses a password-protected customer list during her employment. After TechTrend terminates her, Ella uses the list to solicit TechTrend’s clients for her new business. TechTrend sues Ella for breaching her agency duties. Which statement best describes Ella’s liability?",
        "options":  [
                        "Ella is not liable because her duty of loyalty ended upon termination",
                        "Ella is liable for breaching her continuing duty not to use TechTrend’s confidential information for personal gain",
                        "Ella is not liable unless she used the list during her employment with TechTrend",
                        "Ella is not liable because she can freely use information learned during her employment"
                    ],
        "correct":  "B",
        "explanation":  "An agent’s obligation not to use or disclose the principal’s confidential information continues after termination.",
        "footnoteId":  "55"
    },
    {
        "id":  56,
        "question":  "In an agency relationship where the principal authorizes an agent to manage a retail store but expressly prohibits the agent from hiring subagents, the agent nonetheless appoints a subagent to handle inventory; if the subagent negligently damages goods while performing inventory tasks, is the principal vicariously liable for the subagent\u0027s tort?",
        "options":  [
                        "No, because the agent lacked authority to appoint the subagent",
                        "Yes, because subagents are always considered agents of the principal",
                        "Yes, but only if the subagent was paid by the principal directly",
                        "No, unless the principal ratified the subagent\u0027s appointment"
                    ],
        "correct":  "A",
        "explanation":  "An agent may appoint a subagent only if they have actual or apparent authority to do so, and without such authority, the principal is not liable for the subagent’s acts.",
        "footnoteId":  "56"
    },
    {
        "id":  57,
        "question":  "A principal hires an agent to negotiate a complex real estate deal and grants the agent express authority to appoint subagents for specialized tasks like legal review; the agent appoints a subagent who exceeds their delegated scope and binds the principal to an unfavorable term. What is the principal\u0027s recourse against the agent?",
        "options":  [
                        "The principal has no recourse, as subagents act independently",
                        "The principal is estopped from denying the subagent\u0027s authority",
                        "The principal must ratify the subagent\u0027s actions to maintain the deal",
                        "The principal can seek indemnity from the agent for losses caused by the subagent\u0027s unauthorized acts"
                    ],
        "correct":  "D",
        "explanation":  "When an agent appoints a subagent with authority, the appointing agent remains responsible to the principal for the subagent’s conduct.",
        "footnoteId":  "57"
    },
    {
        "id":  58,
        "question":  "Two co-principals jointly appoint an agent to sell a co-owned property, but one principal terminates the agency relationship midway through negotiations; what is the effect on the agent\u0027s authority to act for the remaining principal?",
        "options":  [
                        "The agent\u0027s authority ends entirely, as termination by one coprincipal affects the joint relationship",
                        "The agent\u0027s authority continues fully for both principals",
                        "The agent\u0027s authority persists only for the terminating principal",
                        "The agent\u0027s authority is suspended until ratification by both"
                    ],
        "correct":  "A",
        "explanation":  "If the agent was authorized to act only on the joint interests of co-principals, termination by one principal ends the agency relationship for both.",
        "footnoteId":  "58"
    },
    {
        "id":  59,
        "question":  "An agent serves two coprincipals with aligned interests in a joint venture but encounters a situation where one principal\u0027s preferred action would harm the other; what must the agent do to avoid breaching fiduciary duties?",
        "options":  [
                        "Proceed with the action favoring the principal who appointed them first",
                        "Disclose the conflict and seek ratification from one principal",
                        "Withdraw from representing both coprincipals if their interests diverge",
                        "Act in the best interest of the joint venture regardless of harm"
                    ],
        "correct":  "C",
        "explanation":  "An agent serving multiple co-principals cannot act adversely to any principal and may need to withdraw if interests diverse.",
        "footnoteId":  "59"
    },
    {
        "id":  60,
        "question":  "A principal appoints an agent to manage a golf course with express instructions not to purchase fertilizer, but the agent buys fertilizer from a supplier, believing it necessary for the golf course’s operations; if the supplier reasonably relies on the agent\u0027s position, is the principal bound by the contract under inherent authority?",
        "options":  [
                        "No, because express instructions limit this type of authority",
                        "Yes, but only if the agent had apparent authority",
                        "No, unless the principal ratifies the purchase",
                        "Yes, as inherent authority protects third parties dealing with agents in customary roles"
                    ],
        "correct":  "D",
        "explanation":  "Inherent authority arises from the agency relation to protect third parties harmed by or dealing with an agent, even when the act exceeds express limits but is customary for the role.",
        "footnoteId":  "60"
    },
    {
        "id":  61,
        "question":  "Distinguish inherent authority from apparent authority in a scenario where an agent\u0027s act exceeds private instructions but aligns with the customary powers of their position, benefiting a third party unaware of the limits.",
        "options":  [
                        "Inherent authority requires the third party\u0027s reasonable belief based on the principal\u0027s manifestations, while apparent authority does not",
                        "Apparent authority derives from the principal\u0027s manifestations, while inherent authority stems solely from the agency relation for third-party protection",
                        "Inherent authority applies only to disclosed principals, while apparent authority applies to undisclosed principals",
                        "Apparent authority protects the principal, while inherent authority protects the agent"
                    ],
        "correct":  "B",
        "explanation":  "Inherent authority is power derived solely from the agency relation for the protection of third parties, distinct from apparent authority which requires the principal\u0027s manifestations.",
        "footnoteId":  "61"
    },
    {
        "id":  62,
        "question":  "Under the Revised Uniform Partnership Act (RUPA), what is the minimum requirement to form a general partnership?",
        "options":  [
                        "Filing a certificate of partnership with the state",
                        "A written agreement signed by all partners",
                        "Two or more individuals or entities carrying on a business for profit",
                        "Registration with the IRS and a state agency"
                    ],
        "correct":  "C",
        "explanation":  "A general partnership forms whenever two or more individuals or entities come together to carry on a business for profit.",
        "footnoteId":  "62"
    },
    {
        "id":  63,
        "question":  "If Biker Bob joins Best Bike Co. as a partner without a partnership agreement, how are profits presumed to be shared under RUPA?",
        "options":  [
                        "Based on each partner’s initial capital contribution",
                        "Equally among all partners",
                        "Proportionally to each partner’s time spent working",
                        "Based on a per-share ownership basis"
                    ],
        "correct":  "B",
        "explanation":  "The presumption is that profits are shared equally unless altered by a partnership agreement.",
        "footnoteId":  "63"
    },
    {
        "id":  64,
        "question":  "If a partner in a general partnership commits a tort while acting in the ordinary course of business, who is liable under RUPA?",
        "options":  [
                        "Only the partner who committed the tort",
                        "Only the partnership, with no personal liability for partners",
                        "The partnership, but only if the other partners approve",
                        "The partnership, with partners jointly and severally liable for unpaid debts"
                    ],
        "correct":  "D",
        "explanation":  "The partnership is liable for a partner’s tort committed in the ordinary course of duty, and partners are jointly and severally liable for unpaid debts.",
        "footnoteId":  "64"
    },
    {
        "id":  65,
        "question":  "Under RUPA, who owns the property acquired by a partnership?",
        "options":  [
                        "The partnership as a separate legal entity",
                        "The individual partners in proportion to their contributions",
                        "The partner who negotiated the purchase",
                        "The partners equally regardless of contribution"
                    ],
        "correct":  "A",
        "explanation":  "The property owned by the partnership is held by the partnership as a separate legal entity.",
        "footnoteId":  "65"
    },
    {
        "id":  66,
        "question":  "If Biker Bob, acting within the ordinary course of Best Bike Co.’s business, signs a contract to purchase inventory without your consent, what is the legal effect under RUPA?",
        "options":  [
                        "The contract is void due to lack of unanimous partner consent",
                        "The contract binds the partnership",
                        "The contract is enforceable only against Bob personally",
                        "The contract requires ratification by all partners to be valid"
                    ],
        "correct":  "C",
        "explanation":  "A partner acting in the ordinary course of duty can contractually bind the partnership.",
        "footnoteId":  "66"
    },
    {
        "id":  67,
        "question":  "Taylor works with Jordan at a small auto repair shop. Jordan owns the building and tools, handles all customer billing, and signs contracts. Taylor repairs cars and is paid 25% of the net profits after expenses are deducted. No taxes are withheld, and Taylor occasionally approves major purchases. When the business faces a lawsuit, Jordan insists Taylor is “just an employee.” Which is most accurate?",
        "options":  [
                        "Taylor is an employee because he contributed only labor, not capital",
                        "Taylor is a partner because sharing net profits is prima facie evidence of partnership",
                        "Taylor is not a partner because the parties never used the word “partnership”",
                        "Taylor is an independent contractor because Jordan owns the building and tools"
                    ],
        "correct":  "B",
        "explanation":  "Sharing net profits is prima facie evidence of partnership, even if contribution is labor/skill rather than capital.",
        "footnoteId":  "67"
    },
    {
        "id":  68,
        "question":  "Maria and Dev run a landscaping business. Maria provides the truck, tools, and financing, while Dev performs all the on-site work. They agree Dev will receive “20% commission” from revenues after deducting expenses like gas, materials, and insurance. Profits are irregularly distributed and sometimes reinvested in equipment. When sued by a supplier, Maria argues Dev is not a partner. Which fact most strongly suggests a partnership?",
        "options":  [
                        "Dev’s payment is tied to profits, not gross revenues",
                        "Dev does not appear on the business’s loan agreements",
                        "The parties never discussed how to divide losses",
                        "The agreement called Dev’s share a “commission”"
                    ],
        "correct":  "A",
        "explanation":  "Receipt of a share of net profits is strong evidence of partnership, regardless of the label “commission” or lack of express loss-sharing discussion.",
        "footnoteId":  "68"
    },
    {
        "id":  69,
        "question":  "Chris and Morgan run a catering service. Chris owns the kitchen and pays suppliers. Morgan manages the cooking staff and receives 30% of the profits after expenses. They never signed a partnership agreement and file no partnership tax returns. When Morgan claims partnership rights, Chris insists she is just an employee on profit-based wages. Which is the best analysis?",
        "options":  [
                        "No partnership exists because partnership tax returns were never filed",
                        "A partnership exists because profit-sharing and joint management show co-ownership",
                        "No partnership exists because they never signed an agreement",
                        "Morgan is only an employee because she provided labor, but not capital"
                    ],
        "correct":  "B",
        "explanation":  "Partnership status depends on substance: sharing profits and co-managing creates a partnership regardless of labels, tax filings, or lack of capital contribution.",
        "footnoteId":  "69"
    },
    {
        "id":  70,
        "question":  "Alex owns a bakery but hires Dana to manage daily operations. Dana receives 20% of gross sales, paid weekly. Dana has no role in financial decisions and her pay is not reduced by expenses. When the bakery is sued for unpaid debts, a creditor argues Dana is a partner. Which is the best answer?",
        "options":  [
                        "Dana is a partner because she received a share of profits",
                        "Dana is a partner because she managed operations",
                        "Dana is not a partner because she received a percentage of gross sales, not net profits",
                        "Dana is not a partner because she contributed only labor"
                    ],
        "correct":  "B",
        "explanation":  "Receiving a percentage of gross sales does not establish partnership; partnership evidence arises from sharing net profits.",
        "footnoteId":  "70"
    },
    {
        "id":  71,
        "question":  "Which is the best prediction of how a court would classify their relationship?",
        "options":  [
                        "They are partners, because Riley called Ash his “partner” publicly",
                        "They are not partners, because they never expressly agreed to share losses",
                        "They are not partners, because Riley alone signed venue contracts",
                        "They are partners, because sharing net profits and joint management indicates intent to co-own a business"
                    ],
        "correct":  "D",
        "explanation":  "Profit-sharing as net profits, combined with Ash’s managerial role, supports partnership formation even without explicit loss-sharing or joint contracting.",
        "footnoteId":  "71"
    },
    {
        "id":  72,
        "question":  "A comedian joins a touring troupe. She is promised 20% of net ticket revenue from performances. The troupe leader makes all decisions about venues, advertising, and membership. The comedian has no formal vote but sometimes suggests set lists, which are occasionally adopted. Taxes are reported on a W-2. When she sues for dissolution of an alleged partnership, which fact most undermines her claim that she was a partner?",
        "options":  [
                        "She contributed no capital to the troupe",
                        "She was paid through a W-2 as an employee",
                        "She occasionally suggested creative choices that were adopted",
                        "She received a share of net profits rather than gross revenue"
                    ],
        "correct":  "B",
        "explanation":  "Employee tax treatment strongly undercuts partnership status when coupled with lack of control.",
        "footnoteId":  "72"
    },
    {
        "id":  73,
        "question":  "A chef joins a restaurant collective. She is promised “an equal cut of all profits,” but the head restaurateur reserves all authority over hiring, firing, and finances. The chef sues, arguing she is a partner. Which is the best legal response under partnership doctrine?",
        "options":  [
                        "Profit-sharing is sufficient on its own to establish partnership",
                        "The absence of an express loss-sharing clause defeats partnership",
                        "Without any right to participate in control, profit-sharing may reflect wages rather than ownership",
                        "Calling herself a “partner” to customers creates estoppel liability, which makes her a partner"
                    ],
        "correct":  "C",
        "explanation":  "Profit-sharing creates a presumption, but lack of any real control undercuts partnership.",
        "footnoteId":  "73"
    },
    {
        "id":  74,
        "question":  "An actor in a small theater troupe receives 25% of net show revenues. The director alone chooses plays, casts roles, and handles contracts. However, the actor occasionally negotiates with venues on the director’s behalf, but only when asked. If the actor sues claiming partnership status, which fact is most likely to persuade a court against finding a partnership?",
        "options":  [
                        "Receiving 25% of net revenues demonstrates a sharing of profits",
                        "Being referred to publicly as a “member” suggests co-ownership",
                        "The absence of an explicit loss-sharing agreement shows no intent to be partners",
                        "The actor’s occasional negotiation duties show only agency, not co-ownership"
                    ],
        "correct":  "D",
        "explanation":  "Limited agency-like acts at another’s discretion do not equate to the requisite right of control.",
        "footnoteId":  "74"
    },
    {
        "id":  75,
        "question":  "A songwriter is promised 30% of net publishing royalties from songs he contributes. The bandleader controls all contracts, tours, and personnel decisions. The songwriter never signed an agreement and is called a “member of the band” in publicity. Which is the strongest basis for rejecting his partnership claim?",
        "options":  [
                        "Sharing royalties can be construed as wages for services",
                        "Profit-sharing conclusively proves partnership",
                        "Labels in publicity are controlling evidence of partnership",
                        "Lack of a written agreement bars partnership formation"
                    ],
        "correct":  "A",
        "explanation":  "Royalties can be classified as compensation for services, and without control, they do not establish co-ownership.",
        "footnoteId":  "75"
    },
    {
        "id":  76,
        "question":  "A photographer is promised 20% of profits from a gallery’s exhibits. He creates promotional content and helps run social media. He is never consulted on gallery finances, leases, or contracts. When disputes arise, the owner reduces his cut to 10% without negotiation. Which fact most strongly undermines his claim of being a partner rather than an employee?",
        "options":  [
                        "The gallery owner unilaterally reduced his profit share from 20% to 10%",
                        "He contributed only labor and no capital to the business",
                        "He participated in profit-sharing tied to gallery revenues",
                        "He was never formally given the title “co-owner” or “partner”"
                    ],
        "correct":  "C",
        "explanation":  "The ability of one partner to unilaterally alter another’s share in profits shows absence of co-ownership and control, which is fatal to partnership status.",
        "footnoteId":  "76"
    },
    {
        "id":  77,
        "question":  "A retiree works for his son-in-law’s construction supply company. He receives a steady monthly payment called a “share,” helps oversee inventory, but files W-2s showing wages. The company’s tax returns show no allocations to him. He later claims partnership status. Which fact most strongly defeats his claim?",
        "options":  [
                        "He contributed labor but no capital to the business",
                        "He occasionally gave advice on supply contracts",
                        "The payments to him were reported as wages on tax forms",
                        "He referred to himself in casual conversation as “one of the owners”"
                    ],
        "correct":  "C",
        "explanation":  "Tax treatment is powerful objective evidence that payments were wages, not profit shares.",
        "footnoteId":  "77"
    },
    {
        "id":  78,
        "question":  "Suppose the retiree had sometimes covered short-term expenses for the business and was repaid with interest, while still receiving his monthly “share.” How does this affect his partnership claim?",
        "options":  [
                        "It strengthens his claim, since contributing loans proves co-ownership",
                        "It weakens his claim, since repayment with interest suggests he acted as a creditor, not co-owner",
                        "It is irrelevant, since loans cannot be considered when assessing partnership factors",
                        "It automatically creates a presumption of partnership under partnership statutes"
                    ],
        "correct":  "B",
        "explanation":  "Loans with repayment + interest are explicitly excluded as evidence of partnership.",
        "footnoteId":  "78"
    },
    {
        "id":  79,
        "question":  "Ralph claims he was Susie’s partner because he worked full-time in her bar, was allowed to take money from the register for personal expenses, and no taxes were withheld from his payments. Which is the best analysis?",
        "options":  [
                        "These facts establish partnership because withholding and payroll records prove employment status, not co-ownership",
                        "These facts suggest an unusual employment arrangement, but absent evidence of shared control or intent, they do not establish partnership",
                        "These facts prove partnership because participation in profits is prima facie evidence of partnership",
                        "These facts prove partnership because failure to withhold taxes demonstrates Bertha’s intent to avoid treating Otto as an employee"
                    ],
        "correct":  "B",
        "explanation":  "Courts emphasize intent + control, not quirks in tax withholding or cash handling.",
        "footnoteId":  "79"
    },
    {
        "id":  80,
        "question":  "Imagine Ralph had paid for part of the bar’s remodeling out of his personal funds, with no written agreement for repayment. Years later, he claims this shows co-ownership. Which is most accurate?",
        "options":  [
                        "His contribution of funds necessarily establishes partnership",
                        "His contribution shows intent to invest, which overrides the absence of formal agreement",
                        "His contribution plus his role as bartender conclusively shows a partnership",
                        "His contribution is consistent with either partnership or a loan; absent evidence of shared control, it does not prove partnership"
                    ],
        "correct":  "D",
        "explanation":  "Capital contribution can support partnership, but without mutual control/intent it doesn’t prove it.",
        "footnoteId":  "80"
    },
    {
        "id":  81,
        "question":  "Two individuals each claim they were “partners” in businesses owned and operated by others. In both situations, the alleged partners: (1) worked in the business for years, (2) received money labeled as “shares” or drawn from revenues, and (3) had close personal relationships with the business owner. Which fact, if established, most strongly undermines their claims of partnership?",
        "options":  [
                        "The money they received was consistently reported as wages on tax forms, with no partnership tax filings",
                        "They did not contribute any capital at the outset of the business",
                        "They were not formally listed as owners of real estate or other business assets",
                        "Their compensation varied depending on the business’s revenue in a given year"
                    ],
        "correct":  "A",
        "explanation":  "Courts treat tax treatment (wages vs. profits, K-1s vs. W-2s",
        "footnoteId":  "81"
    },
    {
        "id":  82,
        "question":  "Jordan and Casey form a partnership to run a consulting firm. Jordan contributes $200,000 in cash while Casey contributes only services. Their agreement is silent on allocation of profits and losses. In the first year, the partnership suffers a $100,000 loss. Which is the most accurate outcome under default rules?",
        "options":  [
                        "Jordan bears the entire loss since Casey contributed no capital",
                        "Jordan and Casey split the $100,000 loss equally",
                        "Casey bears no loss because she contributed only services",
                        "The loss is divided based on their relative contributions ($200,000 to $0)"
                    ],
        "correct":  "B",
        "explanation":  "By default, losses are shared in the same proportion as profits – equally – unless the partnership agreement specifies otherwise.",
        "footnoteId":  "82"
    },
    {
        "id":  83,
        "question":  "Two architects, Sam and Priya, start a design partnership. They shake hands on a deal: Sam contributes $200,000 in capital, Priya contributes only her design skills. They say nothing about profits or losses. After two years, the partnership collapses with $150,000 in losses. Priya argues she should not bear any losses since she never put in capital. Which is the best legal outcome?",
        "options":  [
                        "Priya is correct; service-only partners do not bear losses under default rules",
                        "Courts will refuse to recognize a partnership since Priya contributed no money",
                        "Losses follow capital contributions, so Sam bears the full $150,000",
                        "Losses are shared equally unless otherwise agreed, so Priya bears half"
                    ],
        "correct":  "D",
        "explanation":  "Default rule is equal sharing of profits and losses, even if only one party contributed capital.",
        "footnoteId":  "83"
    },
    {
        "id":  84,
        "question":  "Alex and Dana form a partnership but only write: “Profits shall be shared 75% to Alex and 25% to Dana.” They are silent on losses. The firm soon incurs substantial debt. Dana insists she can’t be charged with 25% of the losses because the agreement doesn’t mention them. Which is the best legal resolution?",
        "options":  [
                        "Alex bears all the losses because he has the larger profit share",
                        "Losses default to equal division unless expressly allocated",
                        "Losses follow the profit split — Dana owes 25%",
                        "Losses are unenforceable here because the agreement was silent"
                    ],
        "correct":  "C",
        "explanation":  "Losses follow the same rule as profits unless otherwise agreed.",
        "footnoteId":  "84"
    },
    {
        "id":  85,
        "question":  "Taylor and Morgan operate a café as partners. The agreement specifies that Morgan will receive a $50,000 “salary” each year, and that “profits will be split equally.” After Year 1, the café breaks even — no profits, no losses. Morgan demands $50,000, insisting it was guaranteed. How should a court resolve this?",
        "options":  [
                        "Morgan is entitled to $50,000, because the partners expressly agreed to it",
                        "Morgan gets $25,000, since “salary” is interpreted as a profit draw",
                        "Morgan is not entitled to $50,000, because partners have no default right to salaries",
                        "Morgan is entitled to payment only if the partnership has enough profits to cover it"
                    ],
        "correct":  "C",
        "explanation":  "By default, partners don’t get salaries; salary provisions are usually treated as profit allocations, not guaranteed payments.",
        "footnoteId":  "85"
    },
    {
        "id":  86,
        "question":  "Jordan and Casey form a partnership. They agree to split profits and losses equally but do not address salaries. In Year 1, the partnership earns $60,000 in profits. Jordan withdraws $20,000 during the year for personal use. Casey withdraws nothing. At year-end, the partners decide to distribute the remaining profits. What are the balances of the partners’ capital accounts at the end of Year 1?",
        "options":  [
                        "Jordan $40,000; Casey $20,000",
                        "Jordan $20,000; Casey $20,000",
                        "Jordan $30,000; Casey $30,000",
                        "Jordan $10,000; Casey $30,000"
                    ],
        "correct":  "D",
        "explanation":  "Each partner is allocated $30,000 (1/2 of $60,000",
        "footnoteId":  "86"
    },
    {
        "id":  87,
        "question":  "A partnership agreement is silent on compensation and allocations. The firm earns $40,000 profit. Sam argues he should receive a “guaranteed payment” of $10,000 because he manages day-to-day operations while Riley only contributed capital and does not work in the business. The partners dispute how this affects their capital accounts. Assume the default rules apply. How should the $40,000 be reflected in the capital accounts?",
        "options":  [
                        "Sam $30,000; Riley $10,000 (Sam gets his “guaranteed payment” first, remainder split)",
                        "Sam $20,000; Riley $20,000 (profits split equally, no salary unless agreed)",
                        "Sam $25,000; Riley $15,000 (split based on labor vs. capital contributions)",
                        "Sam $40,000; Riley $0 (labor counts as entire contribution when other partner is passive)"
                    ],
        "correct":  "B",
        "explanation":  "No partner is entitled to a salary unless agreed. All profits are split equally absent an agreement, regardless of labor vs. capital contributions. Thus, each partner’s capital account increases by $20,000.",
        "footnoteId":  "87"
    },
    {
        "id":  88,
        "question":  "Under the default rules of RUPA, which of the following provisions cannot be waived or eliminated by a partnership agreement?",
        "options":  [
                        "A partner’s right to manage the business on a one-partner-one-vote basis",
                        "A partner’s right to receive profits equally absent agreement",
                        "A partner’s duty of loyalty",
                        "A partner’s power to dissolve the partnership"
                    ],
        "correct":  "C",
        "explanation":  "A partnership agreement cannot eliminate the duty of loyalty.",
        "footnoteId":  "88"
    },
    {
        "id":  89,
        "question":  "Nina and Omar run a general partnership selling bicycles. Without consulting Nina, Omar signs a contract purchasing helmets for resale. Nina had told Omar privately that she opposed expanding into helmets. Is the partnership bound?",
        "options":  [
                        "Yes, because helmet sales are within the ordinary course of the partnership’s business",
                        "No, because Omar lacked actual authority and Nina objected",
                        "Yes, but only if the supplier believed Omar had express approval",
                        "No, because unanimous consent is required for all contracts"
                    ],
        "correct":  "A",
        "explanation":  "One partner acting alone can usually bind the partnership for anything within the ordinary course of the partnership business.",
        "footnoteId":  "89"
    },
    {
        "id":  90,
        "question":  "A partnership runs a bookstore. Without informing the others, one partner signs a contract to sell the store building and use the proceeds to start a nightclub. Which best describes the situation?",
        "options":  [
                        "The sale binds the partnership because each partner is an agent",
                        "The sale requires only a majority vote because it is not ordinary course",
                        "The sale requires majority or unanimous consent because it is outside the ordinary course",
                        "The sale is invalid unless ratified by creditors"
                    ],
        "correct":  "C",
        "explanation":  "For matters outside the ordinary course, a majority of the partners or all of the partners, depending on  the partnership agreement,  must ratify the decision.",
        "footnoteId":  "90"
    },
    {
        "id":  91,
        "question":  "If a partner racks up gambling debts, can the creditors seize partnership assets?",
        "options":  [
                        "Yes, because partners are agents of the partnership",
                        "No, because the partnership is a separate legal entity",
                        "Yes, but only if the debts were incurred during the partnership",
                        "No, unless creditors can prove fraud"
                    ],
        "correct":  "B",
        "explanation":  "The partnership is not liable for the debts of any of its partners because the partnership is a separate legal entity.",
        "footnoteId":  "91"
    },
    {
        "id":  92,
        "question":  "Liam and Chloe run a bakery partnership. Liam orders 50 pounds of flour on credit, even after Chloe told him not to. Chloe also privately told Liam she forbade additional purchases but never notified the supplier. The supplier delivers the flour. Who is liable on the contract?",
        "options":  [
                        "Liam personally, because Chloe restricted his actual authority",
                        "Chloe personally, because she failed to notify the supplier",
                        "Neither the partnership nor Liam, because Chloe prohibited the purchase",
                        "The partnership, because purchases of flour are within the ordinary course of business"
                    ],
        "correct":  "D",
        "explanation":  "One partner acting alone can usually bind the partnership for anything within the ordinary course. The only exception is if the partner did not have authority and the counterparty knew it.",
        "footnoteId":  "92"
    },
    {
        "id":  93,
        "question":  "Which of the following actions requires unanimous consent of the partners under default rules?",
        "options":  [
                        "Hiring a new employee",
                        "Modifying the partnership agreement",
                        "Purchasing new inventory",
                        "Taking out a routine bank loan"
                    ],
        "correct":  "B",
        "explanation":  "Modifying the partnership  is one action that requires unanimous consent under the default rules.",
        "footnoteId":  "93"
    },
    {
        "id":  94,
        "question":  "A client sues a law firm partnership after one partner negligently gives incorrect legal advice. The partnership has only $50,000 in assets, but the judgment is for $200,000. Which is true?",
        "options":  [
                        "Only the negligent partner is liable beyond partnership assets",
                        "Only the managing partner is liable beyond the partnership",
                        "Liability depends on whether the other partners approved the advice",
                        "All partners are jointly and severally liable for the judgment"
                    ],
        "correct":  "D",
        "explanation":  "In a general partnership, all partners are jointly and severally liable, which means they are collectively and individually responsible for the partnership’s debts.",
        "footnoteId":  "94"
    },
    {
        "id":  95,
        "question":  "Ravi and Mei form a partnership to run a flower shop. Mei wants to dissolve the partnership immediately, while Ravi insists that both must agree. Which is correct under the default rules?",
        "options":  [
                        "Mei can dissolve unilaterally, unless the partnership was for a definite duration",
                        "Dissolution always requires unanimous consent",
                        "Ravi is correct because dissolution is an extraordinary action",
                        "Mei can dissolve, but she must first obtain creditor approval"
                    ],
        "correct":  "A",
        "explanation":  "Under the default rules any partner can dissolve the partnership at any time. However, if the partnership is established for a specific purpose or definite duration, the default rule is that dissolving it early requires approval of all partners.",
        "footnoteId":  "95"
    },
    {
        "id":  96,
        "question":  "Which of the following provisions in a partnership agreement would be enforceable?",
        "options":  [
                        "Eliminating the duty of loyalty for one partner who contributes only capital but no labor",
                        "Requiring partners to arbitrate disputes instead of going to court",
                        "Restricting third-party creditors from enforcing contracts entered into by the partnership",
                        "Prohibiting partners from accessing the books and records of the partnership"
                    ],
        "correct":  "B",
        "explanation":  "Arbitration provisions are generally enforceable as a matter of contract law and are not among the restrictions listed under RUPA § 103(b",
        "footnoteId":  "96"
    },
    {
        "id":  97,
        "question":  "Emma and Lucas are partners in a catering business. Emma, without consulting Lucas, signs a contract with a supplier for a bulk order of champagne. Lucas had previously told Emma not to make large purchases without his approval, and the supplier was aware of this restriction but went through with the transaction anyway. Which statement is most accurate under the default rules?",
        "options":  [
                        "The partnership is bound, because Emma acted within the ordinary course of business",
                        "The partnership is bound only if Emma can show the purchase was reasonably necessary to the business",
                        "The partnership is not bound, because the supplier knew Emma lacked authority to make the purchase",
                        "The partnership is not bound, because unanimous consent is required for all large contracts."
                    ],
        "correct":  "C",
        "explanation":  "(Each partner is an agent of the partnership with respect to the partnership\u0027s business. The only exception is if the partner did not have authority from the partnership for the action and the counterparty knew it.",
        "footnoteId":  "97"
    },
    {
        "id":  98,
        "question":  "Ella and Jorge run a catering partnership. Jorge signs a contract to sell Ella’s personal car, claiming he is acting as “partner of the firm.” Which best describes liability?",
        "options":  [
                        "The partnership is bound because partners can bind it generally",
                        "Ella is personally bound because Jorge purported to sell her property",
                        "The partnership is not bound because Jorge acted outside partnership business",
                        "Jorge and the buyer share joint liability for fraud"
                    ],
        "correct":  "C",
        "explanation":  "Selling a partner’s personal property is outside the scope of the ordinary course.",
        "footnoteId":  "98"
    },
    {
        "id":  99,
        "question":  "Under RUPA § 103(b), which of the following may a partnership agreement validly do?",
        "options":  [
                        "Eliminate the duty of loyalty if all partners consent in writing",
                        "Unreasonably reduce the duty of care so long as it is disclosed to all partners",
                        "Eliminate the partnership’s obligation of good faith and fair dealing",
                        "Specify that a partner may dissociate only upon unanimous approval of the other partner"
                    ],
        "correct":  "D",
        "explanation":  "Not among the restrictions listed in RUPA § 103(b",
        "footnoteId":  "99"
    }
]
;
if (typeof module !== 'undefined') { module.exports = QUESTIONS; }
