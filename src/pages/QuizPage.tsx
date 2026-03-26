import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type QuizPageProps = {
  role: "admin" | "teacher" | "student" | "parent";
};

const QuizPage = ({ role }: QuizPageProps) => {
  const navigate = useNavigate();
  const formattedRole = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{formattedRole} Quiz</h1>
            <p className="text-sm text-muted-foreground">Take quizzes and check your assessment progress.</p>
          </div>
          <Button variant="outline" onClick={() => navigate(`/${role}`)}>
            Back to {formattedRole} Dashboard
          </Button>
        </div>

        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-base">Quiz Center</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              This is a placeholder page for quiz activity. Implement quiz content, questions and scoring here.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => window.open("https://quiz-olive-omega.vercel.app/", "_blank")}>Take Quiz</Button>
              <Button variant="outline" onClick={() => navigate(`/${role}`)}>Return</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default QuizPage;
