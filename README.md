# AI Oversight Console

i want you to create a dashboard for shadow ai risk and vagera this is how it should it supposed to be There is no centralized visibility into who are using AI tools, how much the company is spending on it, who approves, how much risk is it surrounded, As AI adoption is increasing so the shadow AI risk is.

TO get a complete picture we need to bring out the sources across multiple origin like spend, usage and risk which lies in different systems so no single API tells you who is using this tool, who is overspending, and how much does it costs so we need to aggregate and make out the layers to access everything at one single place.

1.       Usage Layer:

To know who is using what for identity . I am assuming we as an organization is already having a SSO or IDP in place considering here as OKTA, this doesn’t requires the a new instrumentation, as the consumer data already exists I would just pull out the signin events from Okta's System Log API to see which AI domains employees are authenticating into. That’s the cheapest way to standup in week one.

But there is a catch here SSO doesn’t monitors if the employee uses his personal mail so We can use CASB here to catch traffic to AI domains even when someone signs up with a personal email, also We should only use CASB to see which AI tools employees are accessing, not what they are typing into them. This is enough to identify unauthorized AI usage while protecting employee privacy. If we ever need to monitor the actual content, that should first be reviewed and approved by Legal and HR.

 

Vendor APIs( OpenAI Enterprise, Anthropic Console etc) : admin APIs give exact seat counts and utilization ,the only layer that tells us if we're wasting spend, not just spending it.

 

2.       Spending Layer:

The spend layer works the same way as SSO. If the company already uses an expense platform , we can use the existing data instead of adding new systems. We can look at company card transactions and match them with known AI vendors.

However, finance data has a limitation. It only shows spending that goes through a company card or expense system. If an employee pays for an AI tool personally and never claims it, finance won't see it. That is why the CASB/network layer is still important.

 

Assuming company is already using the workday which helps us to understand which department is responsible for the AI usage or spending which is helpful for decision making.

Now, we need to bring information from these systems together and help manage the applications.

 

Before building these integrations ourselves, I would first check whether the company already uses a platform such as Torii or BetterCloud. These platforms already have connectors for systems like SSO, expense platforms, HRIS, and vendor tools, and can help match users across these systems and provide basic risk information.

The difficult part is not connecting all these systems. The difficult part is matching the same person across different systems. For example, the same employee might appear differently in Okta, the expense system, and a vendor admin console. Doing this manually every month would not work at scale, so the main challenge is building the logic that connects and matches all this data correctly.

So, in week one, I would evaluate whether the existing platform can already handle this matching and provide the data and coverage we need. If it can, we can reuse the existing setup instead of building and maintaining multiple integrations ourselves. If there are gaps, we can build only those specific pieces rather than rebuilding the entire system.

 

 

PART 3: PICK YOUR THREE CHARTS:

Spend vs. Budget Over Time

This chart uses expense data matched with known AI vendors. Instead of showing only today's spending, we show spending month by month along with the budget. This helps the CFO see whether we are staying within budget and when spending started increasing or crossed the limit.

Spend & Seat Utilization by Tool

This chart combines spending data with vendor usage data. Spending tells us how much each AI tool costs, while utilization tells us how many of the paid seats are actually being used. For example, spending $20K on a tool with 90% usage may be reasonable, but spending $20K when only 40% of seats are used could indicate wasted spending.

Shadow AI Exposure by Department

This chart combines SSO/CASB data with HR data from Workday. It shows which AI tools are approved and which are being used without approval, and also tells us which department the usage belongs to. This helps IT and security identify where the biggest shadow AI risk is and which department they should focus on first. i want things to be in inr not in dollors also change the name of the dashboard from Shadow AI control tower to AI Administration console and add the little string in the right top corner like welcome jess/ logout/change password remove the source layers and coverage 1,240 employees · last synced 12 min ago add this beside the console ALSO REMOVE THE IDENTITY RESOLUTION

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://shadow-ai-sense.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c390298e-1b27-4ce7-8fef-448c45163379).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
