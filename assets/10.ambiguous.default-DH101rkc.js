var e=`void h();
void h(int n = 42);

int main() {
    h();  // どちらの h も候補となるため曖昧
}
`;export{e as default};